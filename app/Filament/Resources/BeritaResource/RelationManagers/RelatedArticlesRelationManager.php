<?php

namespace App\Filament\Resources\BeritaResource\RelationManagers;

use Filament\Forms;
use Filament\Tables;
use App\Models\Berita;
use Filament\Forms\Form;
use Filament\Tables\Table;
use Illuminate\Support\Str;
use Filament\Forms\Components\Select;
use Filament\Resources\RelationManagers\RelationManager;

class RelatedArticlesRelationManager extends RelationManager
{
    protected static string $relationship = 'relatedArticles';

    public function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('currentVersion.title')
                    ->label('Title')
                    ->searchable()
                    ->limit(50)
                    ->searchable()
                    ->tooltip(function (Tables\Columns\TextColumn $column): ?string {
                        $state = $column->getState();

                        if (strlen($state) <= $column->getCharacterLimit()) {
                            return null;
                        }

                        // Only render the tooltip if the column content exceeds the length limit.
                        return $state;
                    }),
                Tables\Columns\TextColumn::make('status')
                    ->label('Status')
                    ->badge()
                    ->color(fn(string $state) => match ($state) {
                        'published' => 'success',
                        'draft' => 'warning',
                        default => 'gray',
                    }),
                Tables\Columns\IconColumn::make('is_featured')
                    ->label('Featured')
                    ->boolean(),
                // Tables\Columns\TextColumn::make('pivot.score')
                //     ->label('Score')
                //     ->sortable(),
            ])
            ->headerActions([
                Tables\Actions\Action::make('SelectRelatedArticles')
                    ->label('Select Related Articles')
                    ->form([
                        Select::make('related_articles')
                            ->label('Related Articles')
                            ->multiple()
                            ->searchable()
                            ->preload()
                            ->options(function () {
                                return $this->getOwnerRecord()->relatedArticles->mapWithKeys(function ($article) {
                                    $title = $article->currentVersion->title ?? '(No title)';
                                    $tags = $article->tags ? '[' . implode(', ', $article->tags) . ']' : '';
                                    return [$article->id => "$title $tags"];
                                });
                            })
                            ->default(fn() => $this->getOwnerRecord()->relatedArticles->pluck('id')->toArray())
                            ->getSearchResultsUsing(function (string $search) {
                                return Berita::with('currentVersion')
                                    ->published()
                                    ->where('id', '!=', $this->getOwnerRecord()->id)
                                    ->where(function ($query) use ($search) {
                                        $query->whereHas('currentVersion', function ($q) use ($search) {
                                            $q->where('title', 'ILIKE', "%{$search}%");
                                        });

                                        // Search in tags array if exists
                                        $query->orWhereRaw("tags::text ILIKE ?", ["%{$search}%"]);
                                    })
                                    ->limit(20)
                                    ->get()
                                    ->mapWithKeys(function ($article) {
                                        $title = $article->currentVersion->title ?? '(No title)';
                                        $tags = $article->tags ? '[' . implode(', ', $article->tags) . ']' : '';
                                        return [$article->id => "$title $tags"];
                                    });
                            })
                            ->getOptionLabelUsing(function ($value): ?string {
                                $article = Berita::with('currentVersion')->find($value);
                                if (! $article) return null;

                                $title = $article->currentVersion->title ?? '(No title)';
                                $tags = $article->tags ? '[' . implode(', ', $article->tags) . ']' : '';
                                return "$title $tags";
                            })
                    ])
                    ->action(function (array $data) {
                        $article = $this->getOwnerRecord();

                        // Attach in one direction only:
                        $article->relatedArticles()->syncWithoutDetaching($data['related_articles'] ?? []);

                        // Optionally attach the reverse relation (B => A):
                        foreach ($data['related_articles'] ?? [] as $relatedId) {
                            Berita::find($relatedId)?->relatedArticles()->syncWithoutDetaching([$article->id]);
                        }
                    }),
            ])
            ->actions([
                Tables\Actions\DetachAction::make(),
            ])
            ->emptyStateHeading('No related articles yet')
            ->emptyStateDescription('Use the "Select Related Articles" button above to attach related articles.');
    }
}

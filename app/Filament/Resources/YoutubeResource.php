<?php

namespace App\Filament\Resources;

use App\Filament\Resources\YoutubeResource\Pages;
use App\Filament\Resources\YoutubeResource\RelationManagers;
use App\Models\Youtube;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\ViewField;
use App\Forms\Components\YoutubePreview;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\SelectColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\ToggleColumn;

class YoutubeResource extends Resource
{
    protected static ?string $model = Youtube::class;

    protected static ?string $navigationIcon = 'heroicon-o-rectangle-stack';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                TextInput::make('video_url')
                    ->label('YouTube URL')
                    ->required()
                    ->reactive()
                // ->afterStateUpdated(function ($state, callable $set) {
                //     if (preg_match(
                //         '/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/',
                //         $state,
                //         $matches
                //     )) {
                //         $set('video_id', $matches[1]);
                //     } else {
                //         $set('video_id', null); // clear if invalid
                //     }
                // })
                ,

                // TextInput::make('video_id')
                //     ->label('Video ID')
                //     // ->hidden()
                //     // ->disabled()
                //     ->reactive()
                //     // ->dehydrated()
                //     ->required(),  // This stores the video_id in the backend
                YoutubePreview::make('video_url')
                    ->reactive()
                    ->columnSpanFull()
                    ->label('YouTube Preview'),


            ]);
    }

    public static function extractVideoId($url)
    {
        // Match URL pattern and extract video ID
        preg_match('/(?:https?:\/\/(?:www\.)?youtube\.com\/(?:[^\/\n\s]+\/\S+\/|\S*?[?&]v=)([a-zA-Z0-9_-]{11}))/i', $url, $matches);
        return $matches[1] ?? null;
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('title'),
                ImageColumn::make('thumbnail_url')->label('Thumbnail'),
                TextColumn::make('published_at')
                    ->sortable()
                    ->formatStateUsing(fn($state) => $state?->translatedFormat('l, d F Y')),
                ToggleColumn::make('show_on_home')->label('Home'),
                ToggleColumn::make('show_on_news')->label('News'),
                SelectColumn::make('news_priority')
                    ->label('Priority')
                    ->options([
                        1 => 'Lead Story',
                        2 => 'Side Story',
                        0 => 'Not Featured'
                    ])
                    ->selectablePlaceholder(false)

            ])
            ->defaultSort('published_at', 'desc')
            ->filters([
                //
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getRelations(): array
    {
        return [
            //
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListYoutubes::route('/'),
            'create' => Pages\CreateYoutube::route('/create'),
            'edit' => Pages\EditYoutube::route('/{record}/edit'),
        ];
    }
}

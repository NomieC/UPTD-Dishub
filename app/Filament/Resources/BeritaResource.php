<?php

namespace App\Filament\Resources;

use Carbon\Carbon;
use Filament\Forms;
use Filament\Tables;
use App\Models\Berita;
use Filament\Forms\Form;
use Filament\Tables\Table;
use Illuminate\Support\Str;
use Filament\Resources\Resource;
use RalphJSmit\Filament\SEO\SEO;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Filament\Notifications\Notification;
use Illuminate\Database\Eloquent\Builder;
use App\Services\BeritaSeoGeneratorService;
use App\Filament\Resources\BeritaResource\Pages;
use Illuminate\Database\Eloquent\SoftDeletingScope;
use App\Filament\Resources\BeritaResource\RelationManagers;
use Filament\Forms\Components\Actions as FormActionsContainer;
use Filament\Forms\Components\Actions\Action as FormActionSingular;
use Filament\Forms\Components\{Builder as ComponentsBuilder, Section, Group, TextInput, TagsInput, Textarea, KeyValue, Toggle, FileUpload, DateTimePicker, RichEditor, Grid, SpatieTagsInput, Select};


class BeritaResource extends Resource
{
    protected static ?string $model = Berita::class;

    protected static ?string $navigationIcon = 'heroicon-o-newspaper';
    protected static ?string $navigationGroup = 'Content';
    protected static ?string $navigationLabel = 'Berita';
    protected static ?string $pluralModelLabel = 'Berita';


    protected static function extractPlainTextFromBuilder(array|null $contentData): string
    {
        if (empty($contentData)) { // Handles null or empty array from $get('content')
            return '';
        }

        $plainTextParts = [];
        $blocksToProcess = null;

        // Check if $contentData is an associative array where values are blocks.
        if (!empty($contentData) && is_array(current($contentData)) && isset(current($contentData)['type'])) {
            $blocksToProcess = array_values($contentData); // Extract only the block objects (the values)
        }
        // Fallback: Check for a 'blocks' key (less common for live field data but good for completeness)
        elseif (isset($contentData['blocks']) && is_array($contentData['blocks'])) {
            $blocksToProcess = $contentData['blocks'];
        }
        // Fallback: Check if $contentData itself is a numerically indexed array of blocks
        elseif (!empty($contentData) && isset($contentData[0]['type']) && isset($contentData[0]['data'])) {
            $blocksToProcess = $contentData;
        }

        if (is_array($blocksToProcess)) {
            foreach ($blocksToProcess as $block) {
                // Ensure $block is the actual block data array
                if (!is_array($block) || !isset($block['type']) || !isset($block['data']) || !is_array($block['data'])) {
                    Log::debug("Skipping malformed block structure within extractPlainTextFromBuilder.", ['block_snapshot' => Str::limit(json_encode($block), 100)]);
                    continue;
                }

                if ($block['type'] === 'paragraph' && isset($block['data']['content']) && is_string($block['data']['content'])) {
                    $plainTextParts[] = strip_tags($block['data']['content']);
                }
                // Add other block types if needed:
                // elseif ($block['type'] === 'heading' && isset($block['data']['text_content_key']) && is_string($block['data']['text_content_key'])) {
                //     $plainTextParts[] = strip_tags($block['data']['text_content_key']);
                // }
            }
        } else {
            Log::warning("Could not identify a processable array of blocks in contentData.", ['contentData_snapshot' => Str::limit(json_encode($contentData), 300)]);
        }

        $fullPlainText = implode("\n\n", $plainTextParts);
        $cleanedText = trim(preg_replace('/\s*\n{3,}\s*/', "\n\n", $fullPlainText));
        return Str::limit($cleanedText, 3500, '...');
    }

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Grid::make(2)->schema([
                    TextInput::make('title')
                        ->required()
                        ->autocomplete(false)
                        ->maxLength(150)
                        ->helperText(function (?string $state): string {
                            return (string) Str::of(strlen($state))
                                ->append(' / ')
                                ->append(150 . ' ')
                                ->append(Str::of(__('characters.'))->lower());
                        })
                        ->reactive()->live(onBlur: true),
                    // Seo::make(),
                    TagsInput::make('tags')
                        ->label('Tags'),
                    Toggle::make('is_featured')
                        ->default(false)
                        ->label('Feature this article'),
                    FileUpload::make('thumbnail')
                        ->label('Thumbnail Image')
                        ->disk('public')
                        ->directory('thumbnails')
                        ->acceptedFileTypes(['image/*'])
                        ->image()
                        ->imageEditor()
                        ->panelLayout('integrated')
                        ->required()
                        ->imageResizeMode('cover')
                        ->imageEditorAspectRatios(['16:9', '4:3'])
                        ->visibility('public')
                        ->columnSpanFull(),
                    TextInput::make('thumbnail_alt')
                        ->required()
                        ->autocomplete(false)
                        ->label('Alternative Text')
                        ->live(onBlur: true)
                        ->columnSpanFull(),
                    ComponentsBuilder::make('content')
                        ->blocks([
                            ComponentsBuilder\Block::make('paragraph')
                                ->schema([
                                    RichEditor::make('content')
                                        ->toolbarButtons([
                                            'bold',
                                            'italic',
                                            'underline',
                                            'bulletList',
                                            'orderedList',
                                            'link',
                                            'h1',
                                            'h2',
                                            'h3',
                                            'undo',
                                            'redo',
                                            'blockquote'
                                        ])
                                        ->hiddenLabel()
                                        ->required()
                                ]),
                            ComponentsBuilder\Block::make('image')
                                ->schema([
                                    FileUpload::make('media')
                                        ->directory('media')
                                        ->acceptedFileTypes(['images/*']) // Accept any file temporarily for testing
                                        ->image()
                                        ->imageEditor()
                                        ->panelLayout('integrated')
                                        ->required()
                                        ->imageResizeMode('cover')
                                        ->imageEditorAspectRatios([
                                            '16:9',
                                            '4:3'
                                        ]),
                                    TextInput::make('alt')
                                        ->label('Alternative Text')
                                        ->required()
                                ])
                        ])->columnSpanFull(),
                    DateTimePicker::make('published_at')
                        ->label('Scheduled Publish Date')
                        ->helperText('Leave empty to schedule publish later')
                        ->timezone('Asia/Jakarta')
                        ->seconds(false),

                ]),
                Section::make('SEO Configuration')

                    ->collapsible()
                    ->description('Manage SEO settings. Click "Generate with AI" to get suggestions based on the content above.')
                    ->schema([
                        FormActionsContainer::make([
                            FormActionSingular::make('generateSeoWithAI_live')
                                ->label('Generate SEO with AI (Live Preview)')
                                ->icon('heroicon-o-sparkles')
                                ->action(function (Forms\Get $get, Forms\Set $set, BeritaSeoGeneratorService $seoService) {
                                    $title = $get('title');
                                    $contentBuilderData = $get('content');

                                    $plainTextContent = self::extractPlainTextFromBuilder($contentBuilderData);

                                    if (empty($title) || empty($plainTextContent)) {
                                        Notification::make()
                                            ->title('Missing Content')
                                            ->body('Please fill in the Title and main Content before generating SEO.')
                                            ->warning()->send();
                                        return;
                                    }

                                    Notification::make()->title('Generating SEO...')->body('Please wait.')->info()->send();

                                    $seoSuggestions = $seoService->generateSeoSuggestionsFromText($title, $plainTextContent);

                                    if ($seoSuggestions) {
                                        $set('seo.title', $seoSuggestions['title']);
                                        $set('seo.description', $seoSuggestions['description']);
                                        $set('seo.og_title', $seoSuggestions['og_title']);
                                        $set('seo.og_description', $seoSuggestions['og_description']);
                                        Notification::make()
                                            ->title('SEO Suggestions Generated!')
                                            ->body('Review the suggestions in the fields below.')
                                            ->success()->send();
                                    } else {
                                        Notification::make()
                                            ->title('SEO Generation Failed')
                                            ->body('Could not generate SEO suggestions. Check logs or try again.')
                                            ->danger()->send();
                                    }
                                }),
                        ])->alignCenter()->columnSpanFull()->extraAttributes(['class' => 'mb-4']),

                        SEO::make()
                            ->columnSpanFull(),
                    ]),


            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('currentVersion.title')
                    ->label('Title')
                    ->sortable()
                    ->limit(50)
                    ->tooltip(function (Tables\Columns\TextColumn $column): ?string {
                        $state = $column->getState();

                        if (strlen($state) <= $column->getCharacterLimit()) {
                            return null;
                        }

                        // Only render the tooltip if the column content exceeds the length limit.
                        return $state;
                    })
                    ->searchable(),
                Tables\Columns\SelectColumn::make('status')
                    ->options([
                        'draft' => 'Draft',
                        'published' => 'Published',
                        'archived' => 'Archive'
                    ])
                    ->selectablePlaceholder(false)
                    ->afterStateUpdated(function ($record, $state) {
                        if ($state === 'published' && is_null($record->published_at)) {
                            $record->published_at = now();
                            $record->save();
                        }
                    }),
                Tables\Columns\CheckboxColumn::make('is_featured'),
                Tables\Columns\TextColumn::make('published_at')
                    ->dateTime()
                    ->sortable()
                    ->searchable()
                    ->formatStateUsing(function ($state) {
                        return Carbon::parse($state)->format('d M Y H:i') ?? 'Not Published';
                    }),
                Tables\Columns\TextColumn::make('deleted_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
                Tables\Columns\TextColumn::make('created_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
                Tables\Columns\TextColumn::make('updated_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->modifyQueryUsing(function (Builder $query) {
                return $query
                    ->orderBy('is_featured', 'desc')
                    ->orderBy('published_at', 'desc');
            })
            ->filters([
                Tables\Filters\TrashedFilter::make(),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\ViewAction::make()->url(fn($record) => route('berita.show', $record->currentSlug->slug)),
            ])
            ->recordUrl(fn($record) => static::getUrl('edit', ['record' => $record]))
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                    Tables\Actions\ForceDeleteBulkAction::make(),
                    Tables\Actions\RestoreBulkAction::make(),
                ]),
            ]);
    }

    public static function getRelations(): array
    {
        return [
            RelationManagers\RelatedArticlesRelationManager::class,
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListBeritas::route('/'),
            'create' => Pages\CreateBerita::route('/create'),
            'view' => Pages\ViewBerita::route('/{record}'),
            'edit' => Pages\EditBerita::route('/{record}/edit'),
        ];
    }

    public static function getEloquentQuery(): Builder
    {
        return parent::getEloquentQuery()
            ->withoutGlobalScopes([
                SoftDeletingScope::class,
            ]);
    }
}

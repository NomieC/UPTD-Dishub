<?php

namespace App\Filament\Resources;

use Filament\Forms;
use Filament\Tables;
use App\Models\Berita;
use Filament\Forms\Form;
use Filament\Tables\Table;
use Illuminate\Support\Str;
use Filament\Resources\Resource;
use Illuminate\Support\Facades\Storage;
use Illuminate\Database\Eloquent\Builder;
use App\Filament\Resources\BeritaResource\Pages;
use Illuminate\Database\Eloquent\SoftDeletingScope;
use App\Filament\Resources\BeritaResource\RelationManagers;
use Filament\Forms\Components\{Builder as ComponentsBuilder, TextInput, TagsInput, Textarea, KeyValue, Toggle, FileUpload, DateTimePicker, RichEditor, Grid, SpatieTagsInput, Select};
use RalphJSmit\Filament\SEO\SEO;

class BeritaResource extends Resource
{
    protected static ?string $model = Berita::class;

    protected static ?string $navigationIcon = 'heroicon-o-rectangle-stack';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Grid::make(2)->schema([
                    TextInput::make('title')
                        ->required()
                        ->autocomplete(false)
                        ->maxLength(150)
                        ->helperText("Maximum of 250 characters.")
                        ->live(onBlur: true),
                    // Seo::make(),
                    TagsInput::make('tags')
                        ->label('Tags'),

                    TextArea::make('excerpt')
                        ->label('Subheadline')
                        ->rows(3)
                        ->maxLength(160)
                        ->helperText("Brief summary of the article (maximum of 200 characters)")
                        ->columnSpanFull(),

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
                        ->helperText('Leave empty to schedule publish later'),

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
                    ->sortable(),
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
            //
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

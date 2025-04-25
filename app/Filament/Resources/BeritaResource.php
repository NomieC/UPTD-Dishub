<?php

namespace App\Filament\Resources;

use App\Filament\Resources\BeritaResource\Pages;
use App\Filament\Resources\BeritaResource\RelationManagers;
use App\Models\Berita;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;
use Filament\Forms\Components\{TextInput, TagsInput, Textarea, KeyValue, Toggle, FileUpload, DateTimePicker, RichEditor, Grid, SpatieTagsInput, Select};
use Illuminate\Support\Str;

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
                        ->maxLength(255)
                        ->helperText("Maximum of 255 characters.")
                        // ->afterStateUpdated(function ($state, callable $set) {
                        //     $set('slug', Str::slug($state));
                        // })
                        ->live(onBlur: true),

                    TagsInput::make('tags')
                        ->label('Tags'),

                    // TextInput::make('slug')
                    //     ->required()
                    //     ->unique(Berita::class, 'slug', ignoreRecord: true)
                    //     ->dehydrated(true)  // Ensures the field is submitted even when disabled
                    //     ->disabled()
                    //     ->hidden()
                    //     ->helperText('This slug is automatically generated from the title.'),

                    TextArea::make('excerpt')
                        ->label('Subheadline')
                        ->rows(3)
                        ->maxLength(500)
                        ->helperText("Brief summary of the article (maximum of 500 characters)")
                        ->columnSpanFull(),

                    Toggle::make('is_featured')
                        ->default(false)
                        ->label('Feature this article'),

                    // Select::make('status')
                    //     ->options([
                    //         'draft' => 'Draft',
                    //         'published' => 'Published',
                    //         'archived' => 'Archived',
                    //     ])
                    //     ->default('draft')
                    //     ->required(),

                    FileUpload::make('thumbnail')
                        ->label('Thumbnail Image')
                        ->directory('thumbnails')
                        ->acceptedFileTypes(['*/*']) // Accept any file temporarily for testing
                        ->image()
                        ->imageEditor()
                        ->panelLayout('integrated')
                        // ->required()
                        ->imageResizeMode('cover')
                        ->imageEditorAspectRatios([
                            '16:9',
                            '4:3'
                        ])
                        ->columnSpanFull(),

                    RichEditor::make('content')
                        ->toolbarButtons([
                            'bold',
                            'italic',
                            'underline',
                            'attachFiles',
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
                        ->label('Content')
                        ->required()
                        ->columnSpanFull(),
                    DateTimePicker::make('published_at')
                        ->label('Publication Date')
                        ->helperText('Leave empty to use the current time when publishing'),
                    // KeyValue::make('metadata')
                    //     ->label('Additional Metadata')
                    //     ->keyLabel('Key')
                    //     ->valueLabel('Value')
                    //     ->helperText('Add any additional metadata for this article'),
                ]),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('title')
                    ->searchable(),
                Tables\Columns\TextColumn::make('slug')
                    ->searchable(),
                Tables\Columns\TextColumn::make('thumbnail_url')
                    ->searchable(),
                Tables\Columns\IconColumn::make('is_published')
                    ->boolean(),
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
                Tables\Actions\ViewAction::make(),
                Tables\Actions\EditAction::make(),
            ])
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

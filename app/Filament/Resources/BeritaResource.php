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
use Filament\Forms\Components\{TextInput, Textarea, Toggle, FileUpload, DateTimePicker, RichEditor, Grid, SpatieTagsInput};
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
                        ->maxLength(70)
                        ->helperText("Maximum of 70 characters.")
                        ->live(onBlur: true)
                        ->afterStateUpdated(function ($state, callable $set) {
                            $set('slug', Str::slug($state));
                        }),

                    TextInput::make('slug')
                        ->required()
                        ->unique(ignoreRecord: true)
                        ->dehydrated(true)  // Ensures the field is submitted even when disabled
                        ->disabled()
                        ->helperText('This slug is automatically generated from the title.'),
                    TextInput::make('subheadline')
                        ->label('Subheadline')
                        ->columnSpanFull(),

                    FileUpload::make('thumbnail_image')
                        ->label('Thumbnail Image')
                        ->image()
                        ->required()
                        ->imageResizeMode('cover')
                        ->imageResizeTargetWidth('1000')
                        ->imageResizeTargetHeight('525')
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

                    // TextInput::make('estimated_read_time')
                    //     ->numeric()
                    //     ->label('Estimated Read Time (minutes)')
                    //     ->hint('Automatically filled on save')
                    //     ->disabled(),

                    // DateTimePicker::make('published_at')
                    //     ->label('Published At')
                    //     ->default(now()),

                    Toggle::make('status')
                        ->label('Published')
                        ->inline(false),
                ]),

                // SEO Section
                Grid::make(2)->schema([
                    TextInput::make('seo_title')
                        ->label('SEO Title')
                        ->maxLength(60),

                    Textarea::make('seo_description')
                        ->label('SEO Description')
                        ->maxLength(160)
                        ->rows(3),

                    TextInput::make('canonical_url')
                        ->label('Canonical URL'),
                ]),

                // SpatieTagsInput::make('tags')
                //     ->label('Tags')
                //     ->type('articles')
                //     ->suggestions(['news', 'opinion', 'tech', 'local']),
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

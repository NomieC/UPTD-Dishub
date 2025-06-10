<?php

namespace App\Filament\Resources;

use App\Filament\Resources\PageResource\Pages;
use App\Filament\Resources\PageResource\RelationManagers\SectionsRelationManager;
use App\Models\Page;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Filament\Forms\Components;

class PageResource extends Resource
{
    protected static ?string $model = Page::class;

    protected static ?string $navigationIcon = 'heroicon-o-rectangle-stack';

    protected static ?string $navigationLabel = 'Pages';
    protected static ?string $pluralModelLabel = 'Pages';
    protected static ?string $modelLabel = 'Page';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Components\TextInput::make('title')
                    ->label('Judul')
                    ->required(),

                Components\TextInput::make('slug')
                    ->required()
                    ->unique(ignoreRecord: true),

                Components\Select::make('status')
                    ->options([
                        'draft' => 'Draft',
                        'published' => 'Published',
                        'archived' => 'Archived',
                    ])
                    ->default('draft')
                    ->required(),

                Components\Toggle::make('is_published')
                    ->label('Tampilkan ke Publik')
                    ->default(false),

                Components\Repeater::make('sections')
                    ->relationship() // penting agar tersimpan ke DB
                    ->label('Sections')
                    ->schema([
                        Components\Select::make('type')
                            ->options([
                                'header' => 'Header',
                                'feature' => 'Feature',
                                'content' => 'Content',
                            ])
                            ->required()
                            ->reactive(),

                        Components\Select::make('variant')
                            ->options([
                                'a' => 'A',
                                'b' => 'B',
                                'c' => 'C',
                            ])
                            ->required()
                            ->reactive(),

                        Components\Group::make()
                            ->label('Konten')
                            ->schema(function (callable $get) {
                                $type = $get('type');
                                $variant = $get('variant');

                                if ($type === 'header') {
                                    return [
                                        Components\Repeater::make('content')
                                            ->schema([
                                                Components\FileUpload::make('image'),
                                                Components\TextInput::make('subtitle'),
                                                Components\TextInput::make('title'),
                                                Components\Textarea::make('description'),
                                                Components\TextInput::make('buttonText'),
                                                Components\TextInput::make('buttonUrl'),
                                            ])
                                            ->defaultItems(1),
                                    ];
                                }

                                if ($type === 'feature') {
                                    return [
                                        Components\Repeater::make('content')
                                            ->schema([
                                                Components\TextInput::make('title'),
                                                Components\Textarea::make('description'),
                                                Components\FileUpload::make('image'),
                                            ])
                                            ->defaultItems(1),
                                    ];
                                }

                                if ($type === 'content' && $variant === 'a') {
                                    return [
                                        Components\TextInput::make('content.heading'),
                                        Components\TextInput::make('content.subheading'),
                                        Components\Repeater::make('content.features')
                                            ->schema([
                                                Components\TextInput::make('title'),
                                                Components\Textarea::make('description'),
                                                Components\FileUpload::make('image'),
                                            ])
                                            ->defaultItems(2),
                                    ];
                                }

                                return [
                                    Components\Textarea::make('content')
                                        ->label('Raw JSON')
                                        ->json(),
                                ];
                            }),

                        Components\TextInput::make('order')
                            ->numeric()
                            ->default(0),
                    ])
                    ->defaultItems(1)
                    ->collapsible(),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('title')->searchable()->sortable(),
                Tables\Columns\TextColumn::make('slug')->sortable(),
                Tables\Columns\TextColumn::make('status')->badge(),
                Tables\Columns\IconColumn::make('is_published')->boolean()->label('Publik'),
                Tables\Columns\TextColumn::make('updated_at')->label('Terakhir Diubah')->dateTime(),
            ])
            ->defaultSort('updated_at', 'desc')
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
            SectionsRelationManager::class,
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListPages::route('/'),
            'create' => Pages\CreatePage::route('/create'),
            'edit' => Pages\EditPage::route('/{record}/edit'),
        ];
    }

}

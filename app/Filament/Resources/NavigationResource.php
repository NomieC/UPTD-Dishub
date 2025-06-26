<?php

namespace App\Filament\Resources;

use App\Filament\Resources\NavigationResource\Pages;
use App\Filament\Resources\NavigationResource\RelationManagers;
use App\Models\Navigation;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;
use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\TextInput;

class NavigationResource extends Resource
{
    protected static ?string $model = Navigation::class;

    protected static ?string $navigationGroup = 'Website';
    protected static ?string $navigationLabel = 'Routings';

    protected static ?string $navigationIcon = 'heroicon-m-square-3-stack-3d';

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\TextInput::make('label')
                ->required()
                ->label('Navigation Label'),
            Forms\Components\TextInput::make('url')
                ->nullable()
                ->label('Navigation URL'),
            Forms\Components\TextInput::make('order')
                ->numeric()
                ->default(0)
                ->label('Order'),
            Forms\Components\FileUpload::make('image')
                ->disk('public') // Specify the disk where images will be stored
                ->directory('navigations')
                ->nullable()
                ->label('Image'),
            Forms\Components\Textarea::make('description')
                ->nullable()
                ->label('Description'),

            //         Repeater::make('items')
            //             ->relationship('items')
            //             ->schema([
            //                 TextInput::make('label')->required(),
            //                 TextInput::make('url')->required(),
            //                 TextInput::make('order')->numeric()->default(0),
            //                 Repeater::make('children')
            //                     ->relationship('children')
            //                     ->schema([
            //                         TextInput::make('label')->required(),
            //                         TextInput::make('url')->required(),
            //                         TextInput::make('order')->numeric()->default(0),
            //                     ])
            //                     ->maxItems(4)
            //                     ->defaultItems(0)
            //                     ->collapsible()
            //             ])
            //             ->collapsible()
            //             ->defaultItems(1),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('label')->searchable()->sortable(),
                Tables\Columns\TextColumn::make('url')->sortable()->searchable()->label('URL'),
                Tables\Columns\TextColumn::make('created_at')->dateTime()->label('Dibuat'),
                Tables\Columns\TextColumn::make('updated_at')->dateTime()->label('Terakhir Diubah'),
            ])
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
            ])
            ->modifyQueryUsing(function (Builder $query) {
                // Optionally modify the query here
                $query->whereNull('parent_id'); // Eager load parent_id to avoid N+1 query problem
            });
    }


    public static function getPages(): array
    {
        return [
            'index' => Pages\ListNavigations::route('/'),
            'create' => Pages\CreateNavigation::route('/create'),
            'edit' => Pages\EditNavigation::route('/{record}/edit'),
        ];
    }

    public static function getRelations(): array
    {
        return [
            \App\Filament\Resources\NavigationResource\RelationManagers\NavigationItemRelationManager::class,
        ];
    }
}

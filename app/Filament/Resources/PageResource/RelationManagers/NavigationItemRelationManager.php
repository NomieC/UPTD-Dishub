<?php

namespace App\Filament\Resources\NavigationResource\RelationManagers;

use Filament\Forms;
use Filament\Tables;
use Filament\Resources\RelationManagers\RelationManager;

class NavigationItemRelationManager extends RelationManager
{
    protected static string $relationship = 'items';
    protected static ?string $title = 'Menu Items';

    public function form(Forms\Form $form): Forms\Form
    {
        return $form->schema([
            Forms\Components\TextInput::make('label')
                ->label('Nama Menu')
                ->required(),

            Forms\Components\TextInput::make('url')
                ->label('URL')
                ->required(),

            Forms\Components\TextInput::make('order')
                ->label('Urutan')
                ->numeric()
                ->default(0),

            Forms\Components\Select::make('parent_id')
                ->label('Parent')
                ->relationship('parent', 'label')
                ->searchable()
                ->nullable(),
        ]);
    }

    public function table(Tables\Table $table): Tables\Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('label'),
                Tables\Columns\TextColumn::make('url'),
                Tables\Columns\TextColumn::make('order'),
                Tables\Columns\TextColumn::make('parent.label')->label('Parent'),
            ])
            ->headerActions([
                Tables\Actions\CreateAction::make(),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\DeleteBulkAction::make(),
            ]);
    }
}
<?php

namespace App\Filament\Resources\NavigationResource\RelationManagers;

use Filament\Forms;
use Filament\Tables;
use Filament\Resources\RelationManagers\RelationManager;
use Illuminate\Database\Eloquent\Builder;

class NavigationItemRelationManager extends RelationManager
{
    protected static string $relationship = 'subNavigations'; // Menunjukkan relasi 'items' yang ada di model Navigation
    protected static ?string $title = 'Sub Navigations'; // Judul untuk tampilan

    public function form(Forms\Form $form): Forms\Form
    {
        return $form->schema([
            Forms\Components\TextInput::make('label') // Input untuk Label menu
                ->label('Nama Menu')
                ->required(),

            Forms\Components\TextInput::make('url') // Input untuk URL menu
                ->label('URL')
                ->required(),

            Forms\Components\TextInput::make('order') // Input untuk Urutan
                ->label('Urutan')
                ->numeric()
                ->default(0),

            Forms\Components\Textarea::make('description') // Input untuk Deskripsi
                ->label('Deskripsi')
                ->nullable(),

            Forms\Components\FileUpload::make('image') // Upload untuk gambar menu
                ->label('Gambar')
                ->image()
                ->nullable(),
            Forms\Components\Select::make('parent_id')
                ->relationship('parent', 'label')
                ->nullable()
                ->label('Parent Navigation')
        ]);
    }

    public function table(Tables\Table $table): Tables\Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('label')->label('Label Menu'),
                Tables\Columns\TextColumn::make('url')->label('URL Menu'),
                Tables\Columns\TextColumn::make('order')->label('Urutan'),
                Tables\Columns\TextColumn::make('description')->label('Deskripsi'),
                // Menampilkan jumlah children pada setiap NavigationItem
                // Tables\Columns\TextColumn::make('children_count')
                //     ->label('Jumlah Sub-menu')
                //     ->getStateUsing(function ($record) {
                //         return $record->children->count(); // Menghitung jumlah children
                //     }),
            ])
            ->headerActions([
                Tables\Actions\CreateAction::make(), // Tombol untuk membuat item baru
            ])
            ->actions([
                Tables\Actions\EditAction::make(), // Tombol untuk mengedit item
                Tables\Actions\DeleteAction::make(), // Tombol untuk menghapus item
            ])
            ->bulkActions([
                Tables\Actions\DeleteBulkAction::make(), // Bulk delete action
            ]);
    }

    public static function getEloquentQuery(): Builder
    {
        return parent::getEloquentQuery()
            ->withoutGlobalScopes(); // Menghindari scope soft delete jika ada
    }
}

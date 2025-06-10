<?php

namespace App\Filament\Resources\PageResource\RelationManagers;

use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\RelationManagers\RelationManager;
use Filament\Tables;
use Filament\Tables\Table;

class SectionsRelationManager extends RelationManager
{
    protected static string $relationship = 'sections';
    protected static ?string $title = 'Section';
    protected static ?string $recordTitleAttribute = 'type';

    public function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Select::make('type')
                    ->label('Tipe')
                    ->options([
                        'header' => 'Header',
                        'feature' => 'Feature',
                        'content' => 'Content',
                    ])
                    ->required()
                    ->reactive(),

                Forms\Components\Select::make('variant')
                    ->label('Varian')
                    ->options([
                        'a' => 'A',
                        'b' => 'B',
                        'c' => 'C',
                    ])
                    ->required()
                    ->reactive(),

                Forms\Components\Group::make()
                    ->label('Konten')
                    ->schema(function (callable $get) {
                        $type = $get('type');
                        $variant = $get('variant');

                        if ($type === 'header') {
                            return [
                                Forms\Components\Repeater::make('content')
                                    ->label('Header Items')
                                    ->schema([
                                        Forms\Components\FileUpload::make('image'),
                                        Forms\Components\TextInput::make('subtitle'),
                                        Forms\Components\TextInput::make('title'),
                                        Forms\Components\Textarea::make('description'),
                                        Forms\Components\TextInput::make('buttonText'),
                                        Forms\Components\TextInput::make('buttonUrl'),
                                    ])
                                    ->collapsible()
                                    ->defaultItems(1),
                            ];
                        }

                        if ($type === 'feature') {
                            return [
                                Forms\Components\Repeater::make('content')
                                    ->label('Feature Items')
                                    ->schema([
                                        Forms\Components\TextInput::make('title'),
                                        Forms\Components\Textarea::make('description'),
                                        Forms\Components\FileUpload::make('image'),
                                    ])
                                    ->collapsible()
                                    ->defaultItems(1),
                            ];
                        }

                        if ($type === 'content' && $variant === 'a') {
                            return [
                                Forms\Components\TextInput::make('content.heading')->label('Heading'),
                                Forms\Components\TextInput::make('content.subheading')->label('Subheading'),
                                Forms\Components\Repeater::make('content.features')
                                    ->label('Feature List')
                                    ->schema([
                                        Forms\Components\TextInput::make('title'),
                                        Forms\Components\Textarea::make('description'),
                                        Forms\Components\FileUpload::make('image'),
                                    ])
                                    ->collapsible()
                                    ->defaultItems(3),
                            ];
                        }

                        return [
                            Forms\Components\Textarea::make('content')
                                ->label('Raw JSON (Fallback)')
                                ->json()
                                ->rows(6),
                        ];
                    }),

                Forms\Components\TextInput::make('order')
                    ->label('Urutan')
                    ->numeric()
                    ->default(0),
            ]);
    }

    public function table(Table $table): Table
    {
        return $table
            ->recordTitleAttribute('type')
            ->columns([
                Tables\Columns\TextColumn::make('type'),
                Tables\Columns\TextColumn::make('variant'),
                Tables\Columns\TextColumn::make('order'),
            ])
            ->defaultSort('order')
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
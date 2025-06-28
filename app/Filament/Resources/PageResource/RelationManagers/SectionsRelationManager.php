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
        return $form->schema([
            Forms\Components\Select::make('type')
                ->label('Tipe')
                ->options([
                    'hero' => 'Hero Section',
                    'feature' => 'Feature Section',
                    'content' => 'Content Section',
                ])
                ->required()
                ->reactive(),

            Forms\Components\Select::make('variant')
                ->label('Varian')
                ->options(function (callable $get) {
                    return match ($get('type')) {
                        'hero' => [
                            'default' => 'Hero Default',
                            'a' => 'Header A (Background Image)',
                            'b' => 'Header B (Slider Background)',
                            'c' => 'Header C (Blank)',
                        ],
                        'feature' => [
                            'default' => 'Feature Default',
                            'a' => 'Feature A',
                            'b' => 'Feature B',
                            'c' => 'Feature C',
                        ],
                        'content' => [
                            'default' => 'Content Default',
                            'a' => 'Grid Content A',
                            'b' => 'Content B',
                            'c' => 'Content C',
                        ],
                        default => [],
                    };
                })
                ->required()
                ->reactive(),

            Forms\Components\Group::make()
                ->label('Konten')
                ->schema(function (callable $get) {
                    $type = $get('type');
                    $variant = $get('variant');

                    if ($type === 'hero') {
                        return [
                            Forms\Components\Repeater::make('content')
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
                            Forms\Components\TextInput::make('content.heading'),
                            Forms\Components\TextInput::make('content.subheading'),
                            Forms\Components\Repeater::make('content.features')
                                ->schema([
                                    Forms\Components\TextInput::make('title'),
                                    Forms\Components\Textarea::make('description'),
                                    Forms\Components\FileUpload::make('image'),
                                ])
                                ->collapsible()
                                ->defaultItems(1),
                        ];
                    }

                    if ($type === 'content' ) {
                        return [
                            Forms\Components\TextInput::make('content.heading'),
                            Forms\Components\TextInput::make('content.subheading'),
                            Forms\Components\Repeater::make('content.features')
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
                Tables\Columns\TextColumn::make('type')->label('Type'),
                Tables\Columns\TextColumn::make('variant')->label('Variant'),
                Tables\Columns\TextColumn::make('order')->label('Order'),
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
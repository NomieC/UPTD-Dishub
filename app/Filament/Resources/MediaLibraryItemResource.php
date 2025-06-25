<?php

namespace App\Filament\Resources;

use Filament\Forms;
use Filament\Tables;
use Filament\Forms\Form;
use Filament\Tables\Table;
use App\Models\MediaLibraryItem;
use Filament\Resources\Resource;
use Filament\Forms\Components\Grid;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Section;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Illuminate\Database\Eloquent\Builder;
use Awcodes\Curator\Components\Forms\CuratorPicker;
use Illuminate\Database\Eloquent\SoftDeletingScope;
use Awcodes\Curator\Components\Tables\CuratorColumn;
use App\Filament\Resources\MediaLibraryItemResource\Pages;
use App\Filament\Resources\MediaLibraryItemResource\RelationManagers;

class MediaLibraryItemResource extends Resource
{
    protected static ?string $model = MediaLibraryItem::class;

    protected static ?string $navigationGroup = 'Content';

    protected static ?string $navigationIcon = 'heroicon-o-photo';
    protected static ?string $navigationLabel = 'Media Library';

    public static function form(Form $form): Form
    {
        return $form->schema([
            Section::make('Media Info')
                ->description('Detail informasi media yang akan ditampilkan di website.')
                ->schema([
                    Grid::make(2)->schema([
                        Select::make('type')
                            ->label('Group')
                            ->options([
                                'documentation' => 'Documentation',
                                'procedure' => 'Procedure (SOP)',
                            ])
                            ->required(),

                        TextInput::make('title')
                            ->label('Title')
                            ->required(),
                    ]),

                    Textarea::make('description')
                        ->label('Description')
                        ->maxLength(500)
                        ->rows(4),
                ]),

            Section::make('Media File')
                ->description('Unggah atau pilih file media dari pustaka.')
                ->schema([
                    CuratorPicker::make('media_id')
                        ->label('Media File')
                        ->required(),
                ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table->columns([
            Tables\Columns\TextColumn::make('type')->label('Group')->badge(),
            Tables\Columns\TextColumn::make('title')->searchable(),
            Tables\Columns\TextColumn::make('description')->limit(50),
            CuratorColumn::make('media')->label('Preview'),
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
            'index' => Pages\ListMediaLibraryItems::route('/'),
            'create' => Pages\CreateMediaLibraryItem::route('/create'),
            'edit' => Pages\EditMediaLibraryItem::route('/{record}/edit'),
        ];
    }
}

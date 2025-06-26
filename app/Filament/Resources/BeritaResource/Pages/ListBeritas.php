<?php

namespace App\Filament\Resources\BeritaResource\Pages;

use App\Filament\Resources\BeritaResource;
use Filament\Actions;
use Filament\Resources\Pages\ListRecords;

class ListBeritas extends ListRecords
{
    protected static string $resource = BeritaResource::class;

    protected static ?string $title = 'Berita';



    protected function getHeaderWidgets(): array
    {
        return [
            \App\Filament\Resources\BeritaResource\Widgets\StatsOverview::class,
            \App\Filament\Resources\BeritaResource\Widgets\MostAccessedBerita::class,
            \App\Filament\Resources\BeritaResource\Widgets\ViewChart::class,
        ];
    }

    protected function getHeaderActions(): array
    {
        return [
            Actions\CreateAction::make(),
        ];
    }
}

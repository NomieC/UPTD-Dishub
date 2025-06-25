<?php

namespace App\Filament\Resources\UserResource\Widgets;

use Filament\Tables;
use Filament\Tables\Table;
use Filament\Widgets\TableWidget as BaseWidget;
use App\Models\Visit;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Collection;

class VisitorsLocation extends BaseWidget
{
    protected static ?string $heading = 'Recent Visitors';


    public function table(Table $table): Table
    {
        return $table
            ->query($this->getVisitQuery())
            ->columns([
                Tables\Columns\TextColumn::make('url')->label('Visited URL')->limit(50),
                Tables\Columns\TextColumn::make('ip_address'),
                Tables\Columns\TextColumn::make('geo_city')->label('City'),
                Tables\Columns\TextColumn::make('geo_country')->label('Country'),
                Tables\Columns\TextColumn::make('created_at')->dateTime('Y-m-d H:i')->label('Visited At')
                    ->tooltip(fn($state) => $state->format('Y-m-d H:i:s')),
            ]);
    }

    protected function getVisitQuery(): Builder
    {
        return Visit::query()->latest()->limit(20)
            ->select('*') // We'll hydrate GeoIP manually
            ->tap(function ($query) {
                // Append fake columns dynamically after fetch (via `afterTableRendered`)
                $query->withCasts(['created_at' => 'datetime']);
            });
    }
}

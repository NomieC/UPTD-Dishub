<?php

namespace App\Filament\Resources\BeritaResource\Widgets;

use App\Models\Berita;
use Filament\Widgets\StatsOverviewWidget as BaseWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class StatsOverview extends BaseWidget
{
    protected function getStats(): array
    {
        $totalViews = Berita::sum('views');
        $draftCount = Berita::where('status', 'draft')->count();
        $publishedToday = Berita::whereDate('created_at', today())
            ->where('status', 'published')
            ->count();

        return [
            Stat::make('Total Views', number_format($totalViews)),
            Stat::make('Draft Articles', $draftCount),
            Stat::make('Published Today', $publishedToday),
        ];
    }
}

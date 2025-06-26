<?php

namespace App\Filament\Resources\BeritaResource\Widgets;

use Filament\Widgets\ChartWidget;
use Illuminate\Support\Facades\DB;
use App\Models\ArticleAccessLog;
use Carbon\Carbon;

class ViewChart extends ChartWidget
{
    protected static ?string $heading = 'Views Chart';
    protected static ?string $maxHeight = '300px';
    protected static ?string $pollingInterval = null; // disable polling

    // Add built-in filter support
    public ?string $filter = 'daily';

    protected function getFilters(): ?array
    {
        return [
            'daily' => 'Daily (last 14 days)',
            'weekly' => 'Weekly (last 12 weeks)',
            'monthly' => 'Monthly (last 12 months)',
            'yearly' => 'Yearly (last 5 years)',
        ];
    }

    protected function getData(): array
    {
        [$start, $end, $format, $intervalLabel] = $this->getRangeConfig($this->filter);

        $rows = DB::table('article_access_logs')
            ->selectRaw("TO_CHAR(accessed_at, '{$format}') as label, COUNT(*) as count")
            ->whereBetween('accessed_at', [$start, $end])
            ->groupBy('label')
            ->orderBy('label')
            ->get();

        return [
            'datasets' => [[
                'label' => 'Views',
                'data' => $rows->pluck('count'),
                'backgroundColor' => '#3b82f6',
                'borderColor' => '#3b82f6',
                'fill' => false,
                'tension' => 0.3,
            ]],
            'labels' => $rows->pluck('label'),
        ];
    }

    protected function getType(): string
    {
        return 'line';
    }

    private function getRangeConfig(string $filter): array
    {
        $now = now();
        return match ($filter) {
            'daily' => [
                $now->copy()->subDays(14)->startOfDay(),
                $now,
                'YYYY-MM-DD',
                'Daily',
            ],
            'weekly' => [
                $now->copy()->subWeeks(12)->startOfWeek(),
                $now,
                'IYYY-IW',
                'Weekly',
            ],
            'monthly' => [
                $now->copy()->subMonths(12)->startOfMonth(),
                $now,
                'YYYY-MM',
                'Monthly',
            ],
            'yearly' => [
                $now->copy()->subYears(5)->startOfYear(),
                $now,
                'YYYY',
                'Yearly',
            ],
            default => [
                now()->subDays(14)->startOfDay(),
                now(),
                'YYYY-MM-DD',
                'Daily',
            ],
        };
    }
}

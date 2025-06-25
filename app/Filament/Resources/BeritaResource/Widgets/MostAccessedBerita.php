<?php

namespace App\Filament\Resources\BeritaResource\Widgets;

use App\Models\Berita;
use Filament\Widgets\Widget;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\DatePicker;
use Filament\Forms;
use Filament\Forms\Contracts\HasForms;
use Filament\Forms\Concerns\InteractsWithForms;
use Illuminate\Support\Carbon;

class MostAccessedBerita extends Widget implements HasForms
{

    use InteractsWithForms;

    protected static string $view = 'filament.resources.berita-resource.widgets.most-accessed-berita';

    public ?string $presetRange = '30_days';
    public ?string $startDate = null;
    public ?string $endDate = null;

    protected function getFormSchema(): array
    {
        return [
            Select::make('presetRange')
                ->label('Range')
                ->options([
                    'today' => 'Today',
                    '7_days' => 'Last 7 Days',
                    '30_days' => 'Last 30 Days',
                    'custom' => 'Custom Range',
                ])
                ->default('30_days')
                ->live()
                ->afterStateUpdated(function ($state, callable $set) {
                    if ($state !== 'custom') {
                        $set('startDate', null);
                        $set('endDate', null);
                    }
                }),

            DatePicker::make('startDate')
                ->visible(fn(callable $get) => $get('presetRange') === 'custom')
                ->required(fn(callable $get) => $get('presetRange') === 'custom'),

            DatePicker::make('endDate')
                ->visible(fn(callable $get) => $get('presetRange') === 'custom')
                ->required(fn(callable $get) => $get('presetRange') === 'custom'),
        ];
    }

    protected function getViewData(): array
    {
        // 1. Define start and end dates
        $start = match ($this->presetRange) {
            'today' => now()->startOfDay(),
            '7_days' => now()->subDays(7)->startOfDay(),
            '30_days' => now()->subDays(30)->startOfDay(),
            'custom' => $this->startDate ? Carbon::parse($this->startDate)->startOfDay() : now()->subDays(30)->startOfDay(),
            default => now()->subDays(30)->startOfDay(),
        };

        $end = match ($this->presetRange) {
            'custom' => $this->endDate ? Carbon::parse($this->endDate)->endOfDay() : now()->endOfDay(),
            default => now()->endOfDay(),
        };

        // 2. Query most accessed within the range
        $beritas = Berita::select('berita.*')
            ->withCount([
                'accessLogs as views_in_range' => fn($query) =>
                $query->whereBetween('accessed_at', [$start, $end]),
                'accessLogs as total_views',
            ])
            ->orderByDesc('views_in_range')
            ->limit(5)
            ->get();

        // 3. Fallback: If no articles in the date range
        $usingFallback = false;
        if ($beritas->sum('views_in_range') === 0) {
            $usingFallback = true;
            $beritas = Berita::select('berita.*')
                ->withCount([
                    'accessLogs as views_in_range' => fn() => null, // empty/irrelevant
                    'accessLogs as total_views',
                ])
                ->orderByDesc('total_views')
                ->limit(5)
                ->get();
        }

        return [
            'beritas' => $beritas,
            'start' => $start,
            'end' => $end,
            'usingFallback' => $usingFallback,
        ];
    }
}

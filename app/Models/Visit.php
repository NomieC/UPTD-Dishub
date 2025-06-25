<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Visit extends Model
{
    protected $fillable = [
        'ip_address',
        'url',
        'referrer',
        'user_agent',
        'device',
    ];

    public static function uniqueVisitorsCount($startDate, $endDate)
    {
        return static::whereBetween('created_at', [$startDate, $endDate])
            ->distinct('ip_address')
            ->count('ip_address');
    }

    public static function todayCount()
    {
        return static::whereDate('created_at', now()->toDateString())
            ->distinct('ip_address')
            ->count('ip_address');
    }

    public static function last24HoursCount()
    {
        return static::where('created_at', '>=', now()->subDay())
            ->distinct('ip_address')
            ->count('ip_address');
    }

    public function getGeoCityAttribute(): string
    {
        return geoip($this->ip_address)->city ?? '—';
    }

    public function getGeoCountryAttribute(): string
    {
        return geoip($this->ip_address)->country ?? '—';
    }
}

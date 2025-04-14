<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SecurityLog extends Model
{
    protected $fillable = [
        'ip_address',
        'url',
        'user_agent',
        'method',
        'is_suspicious',
        'notes',
    ];

    public function markSuspicious($notes = null)
    {
        $this->is_suspicious = true;

        if ($notes) {
            $this->notes = $notes;
        }

        $this->save();

        return $this;
    }

    public function scopeSuspicious($query)
    {
        return $query->where('is_suspicious', true);
    }

    public static function purgeOlderThan($days, $batchSize = 5000)
    {
        $cutoffDate = now()->subDays($days);
        $totalDeleted = 0;

        do {
            $deleted = static::where('created_at', '<', $cutoffDate)
                ->limit($batchSize)
                ->delete();

            $totalDeleted += $deleted;

            if ($deleted > 0) {
                // Small pause to reduce database load
                usleep(200000); // 0.2 seconds
            }
        } while ($deleted > 0);

        return $totalDeleted;
    }
}

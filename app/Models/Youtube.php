<?php

namespace App\Models;

use App\Services\YouTubeService;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Youtube extends Model
{
    protected $table = 'youtube';

    use HasUuids;
    protected $fillable = [
        'video_url',
        'video_id',
        'title',
        'thumbnail_url',
        'description',
        'published_at',
        'show_on_home',
        'show_on_news',
        'news_priority',
        'trending_score',
        'published_at',
        'last_synced_at',
    ];

    protected $casts = [
        'news_priority' => 'integer',
        'published_at' => 'datetime',
        'last_synced_at' => 'datetime',
        'show_on_home' => 'boolean',
        'show_on_news' => 'boolean',
    ];

    protected static function booted()
    {
        static::saved(function ($video) {
            // Sync show_on_news flag based on priority
            $video->updateQuietly([
                'show_on_news' => in_array($video->news_priority, [1, 2]),
            ]);

            // Enforce only 1 record with show_on_home = true
            if ($video->show_on_home) {
                static::where('id', '!=', $video->id)
                    ->where('show_on_home', true)
                    ->get()
                    ->each(function ($other) {
                        if ($other->show_on_home) {
                            $other->updateQuietly(['show_on_home' => false]);
                        }
                    });
            }

            // If set to priority 1
            if ($video->news_priority === 1) {
                $existingPriority1 = static::where('news_priority', 1)
                    ->where('id', '!=', $video->id)
                    ->first();

                if ($existingPriority1) {
                    // Demote to 2
                    $existingPriority1->updateQuietly(['news_priority' => 2]);

                    // Enforce max 3 for priority 2
                    $priorityTwoCount = static::where('news_priority', 2)->count();
                    if ($priorityTwoCount > 3) {
                        $lowest = static::where('news_priority', 2)
                            ->orderBy('trending_score', 'asc')
                            ->first();

                        if ($lowest) {
                            $lowest->updateQuietly(['news_priority' => 0, 'show_on_news' => false]);
                        }
                    }
                }
            }

            // If directly set to priority 2
            if ($video->news_priority === 2) {
                $priorityTwoCount = static::where('news_priority', 2)
                    ->where('id', '!=', $video->id)
                    ->count();

                if ($priorityTwoCount >= 3) {
                    $lowest = static::where('news_priority', 2)
                        ->where('id', '!=', $video->id)
                        ->orderBy('trending_score', 'asc')
                        ->first();

                    if ($lowest) {
                        $lowest->updateQuietly(['news_priority' => 0, 'show_on_news' => false]);
                    }
                }
            }
        });

        static::saving(function ($video) {
            // Sync metadata if video_id changed
            if ($video->isDirty('video_id')) {
                $data = YouTubeService::fetchVideoDetails($video->video_id);

                if ($data) {
                    $video->title = $data['title'] ?? $video->title;
                    $video->description = $data['description'] ?? $video->description;
                    $video->thumbnail_url = $data['thumbnail_url'] ?? $video->thumbnail_url;
                    $video->published_at = $data['published_at'] ?? $video->published_at;
                    $video->last_synced_at = now();
                }
            }
        });
    }

    /**
     * Accessor to embed YouTube iframe.
     */
    public function getEmbedHtmlAttribute(): string
    {
        return '<iframe width="560" height="315" src="https://www.youtube.com/embed/' . $this->video_id . '" frameborder="0" allowfullscreen></iframe>';
    }

    /**
     * Accessor to compute trending score dynamically (optional).
     */
    public function getTrendingScoreComputedAttribute(): float
    {
        $viewWeight = 1.5;
        $likeWeight = 2;
        $commentWeight = 0.5;
        $decayFactor = 10;

        $daysOld = $this->published_at
            ? now()->diffInDays($this->published_at)
            : 0;

        return ($this->view_count * $viewWeight)
            + ($this->like_count * $likeWeight)
            + ($this->comment_count * $commentWeight)
            - ($daysOld * $decayFactor);
    }

    /**
     * Scope for top trending videos.
     */
    public function scopeTrending($query, $limit = 5)
    {
        return $query->orderByDesc('trending_score')->take($limit);
    }

    /**
     * Scope to limit recent videos.
     */
    public function scopeRecent($query, $days = 30)
    {
        return $query->where('published_at', '>=', now()->subDays($days));
    }

    /**
     * Scope to get the one video shown on home.
     */
    public function scopeHomeVideo($query)
    {
        return $query->where('show_on_home', true)->latest('published_at')->limit(1);
    }

    /**
     * Scope to get videos shown on news.
     */
    public function scopeNewsVideos($query)
    {
        return $query->where('show_on_news', true)
            ->where('news_priority', '!=', 0)
            ->orderBy('news_priority')
            ->orderByDesc('published_at');
    }

    /**
     * Static method to get the video for home directly.
     */
    public static function getHomeVideo()
    {
        return static::homeVideo()->first();
    }

    /**
     * Static method to get news videos directly.
     */
    public static function getNewsVideos()
    {
        return static::newsVideos()->get();
    }
}

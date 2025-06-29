<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

class YoutubeService
{
    public static function fetchVideoDetails(string $videoId): ?array
    {
        $apiKey = config('services.youtube.key');

        $response = Http::get("https://www.googleapis.com/youtube/v3/videos", [
            'id' => $videoId,
            'part' => 'snippet,statistics',
            'key' => $apiKey,
        ]);

        if ($response->failed() || empty($response['items'][0])) {
            return null;
        }

        $video = $response['items'][0];

        return [
            'title' => $video['snippet']['title'],
            'description' => $video['snippet']['description'],
            'thumbnail_url' => $video['snippet']['thumbnails']['high']['url'] ?? null,
            'published_at' => $video['snippet']['publishedAt'],
            'view_count' => $video['statistics']['viewCount'] ?? 0,
            'like_count' => $video['statistics']['likeCount'] ?? 0,
            'comment_count' => $video['statistics']['commentCount'] ?? 0,
            'last_synced_at' => now(),

        ];
    }
}

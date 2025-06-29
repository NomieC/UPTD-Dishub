<?php

namespace App\Filament\Resources\YoutubeResource\Pages;

use Exception;
use Filament\Actions;
use App\Services\YoutubeService;
use Illuminate\Support\Facades\Log;
use Illuminate\Database\Eloquent\Model;
use Filament\Resources\Pages\CreateRecord;
use App\Filament\Resources\YoutubeResource;
use Filament\Notifications\Notification;
use Illuminate\Validation\ValidationException;

class CreateYoutube extends CreateRecord
{
    protected static string $resource = YoutubeResource::class;

    protected function mutateFormDataBeforeCreate(array $data): array
    {
        try {
            if (!empty($data['video_url'])) {
                if (preg_match(
                    '/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/',
                    $data['video_url'],
                    $matches
                )) {
                    $data['video_id'] = $matches[1];
                } else {
                    throw ValidationException::withMessages([
                        'video_url' => 'The YouTube URL is invalid.',
                    ]);
                }
            }

            if (!$videoId = $data['video_id'] ?? null) {
                throw new Exception('Invalid YouTube video URL or video ID.');
            }

            $fetchedData = YouTubeService::fetchVideoDetails($videoId);
            if (!$fetchedData) {
                throw new Exception('Unable to retrieve video data from YouTube API.');
            }

            $views = $fetchedData['view_count'] ?? 0;
            $likes = $fetchedData['like_count'] ?? 0;
            $comments = $fetchedData['comment_count'] ?? 0;
            $publishedAt = \Carbon\Carbon::parse($fetchedData['published_at'] ?? now());

            $days = $publishedAt->diffInDays(now()) + 1;

            $score = (
                ($views * 0.5) +
                ($likes * 2) +
                ($comments * 3)
            ) / pow($days, 1.5);

            $data = array_merge(
                $data,
                collect($fetchedData)->only([
                    'title',
                    'description',
                    'thumbnail_url',
                    'published_at',
                    'last_synced_at',
                ])->toArray(),
                [
                    'trending_score' => $score,
                    'show_on_home' => $data['show_on_home'] ?? false,
                    'show_on_news' => $data['show_on_news'] ?? false,
                    'news_priority' => $data['news_priority'] ?? 0,
                ]
            );

            return $data;
        } catch (Exception $e) {
            Log::error($e->getMessage());
            throw $e;
            // return $data; // fallback if you want to allow creation without fetched data
        }
    }

    protected function handleRecordCreation(array $data): Model
    {
        try {
            // dd($data);
            return \App\Models\Youtube::create($data);
        } catch (Exception $e) {
            Log::error('YouTube video creation failed: ' . $e->getMessage());

            throw new Exception('Error creating article: ' . $e->getMessage());
            // You can rethrow the exception or show a validation error
            // throw \Filament\Notifications\Notification::make()
            //     ->title('Error')
            //     ->body("Video could not be created: " . $e->getMessage())
            //     ->danger()
            //     ->send();
        }
    }

    protected function getRedirectUrl(): string
    {
        return static::getResource()::getUrl('index');
    }

    protected function getCreatedNotification(): ?Notification
    {
        return Notification::make()
            ->success()
            ->title('Article created')
            ->body('The article has been created successfully.');
    }
}

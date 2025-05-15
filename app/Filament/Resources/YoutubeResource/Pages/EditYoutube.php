<?php

namespace App\Filament\Resources\YoutubeResource\Pages;

use App\Filament\Resources\YoutubeResource;
use Filament\Actions;
use Filament\Resources\Pages\EditRecord;
use Filament\Notifications\Notification;
use Illuminate\Support\Carbon;
use Illuminate\Validation\ValidationException;

class EditYoutube extends EditRecord
{
    protected static string $resource = YoutubeResource::class;

    protected function mutateFormDataBeforeSave(array $data): array
    {
        try {
            $existingUrl = $this->record->video_url ?? null;
            $newUrl = $data['video_url'] ?? null;

            // No change, notify and skip
            if ($existingUrl === $newUrl) {
                Notification::make()
                    ->title('No Changes Detected')
                    ->body('The YouTube URL is unchanged. Video data was not synced again.')
                    ->info()
                    ->send();

                return $data;
            }

            // Validate YouTube URL
            if (!preg_match('/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/', $newUrl, $matches)) {
                throw ValidationException::withMessages([
                    'video_url' => 'The YouTube URL is invalid.',
                ]);
            }

            $videoId = $matches[1];

            // Fetch video metadata
            $fetchedData = \App\Services\YouTubeService::fetchVideoDetails($videoId);
            if (!$fetchedData) {
                throw new \Exception('Unable to retrieve video data from the YouTube API.');
            }

            // Calculate trending score
            $views = $fetchedData['view_count'] ?? 0;
            $likes = $fetchedData['like_count'] ?? 0;
            $comments = $fetchedData['comment_count'] ?? 0;
            $publishedAt = Carbon::parse($fetchedData['published_at'] ?? now());

            $days = $publishedAt->diffInDays(now()) + 1;

            $score = (
                ($views * 0.5) +
                ($likes * 2) +
                ($comments * 3)
            ) / pow($days, 1.5);

            // Merge all valid data into $data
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
                    'video_id' => $videoId,
                    'trending_score' => $score,
                    'show_on_home' => $data['show_on_home'] ?? false,
                    'show_on_news' => $data['show_on_news'] ?? false,
                    'news_priority' => $data['news_priority'] ?? 0,
                ]
            );

            return $data;
        } catch (ValidationException $e) {
            // Show validation error to the user
            Notification::make()
                ->title('Invalid Input')
                ->body($e->getMessage())
                ->danger()
                ->send();

            // Prevent saving
            throw $e;
        } catch (\Throwable $e) {
            // Catch any other errors
            Notification::make()
                ->title('Error Occurred')
                ->body($e->getMessage())
                ->danger()
                ->send();

            // Prevent saving
            throw $e;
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
            ->title('Article updated')
            ->body('The article has been updated successfully.');
    }

    protected function getHeaderActions(): array
    {
        return [
            Actions\DeleteAction::make(),
        ];
    }
}

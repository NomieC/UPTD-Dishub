<?php

namespace App\Filament\Resources\BeritaResource\Pages;

use Exception;
use Throwable;
use Carbon\Carbon;
use Filament\Actions;
use App\Models\Berita;
use App\Models\BeritaSlug;
use Illuminate\Support\Str;
use App\Models\ArticleVersion;
use App\Jobs\UpdateArticleSEOJob;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Mews\Purifier\Facades\Purifier;
use Filament\Support\Exceptions\Halt;
use Illuminate\Database\Eloquent\Model;
use App\Jobs\PublishScheduledArticleJob;
use Filament\Notifications\Notification;
use App\Filament\Resources\BeritaResource;
use Filament\Resources\Pages\CreateRecord;
use App\Console\Commands\PublishScheduledBerita;

class CreateBerita extends CreateRecord
{
    protected static string $resource = BeritaResource::class;

    protected array $submittedData = [];

    protected function mutateFormDataBeforeCreate(array $data): array
    {
        // Generate slug from title
        $data['slug'] = Str::slug($data['title']);

        $data['content'] = collect($data['content'])->map(function ($block) {
            if ($block['type'] === 'paragraph') {
                $block['data']['content'] = Purifier::clean($block['data']['content'], [
                    'HTML.Allowed' => 'p,b,strong,i,em,u,a[href],ul,ol,li,h1,h2,h3,blockquote,br',
                ]);
            }
            return $block;
        })->toArray();

        $this->submittedData = $data;
        return $data;
    }

    protected function handleRecordCreation(array $data): Model
    {
        try {
            return DB::transaction(function () use ($data) {
                $berita = Berita::create([
                    'slug' => $data['slug'],
                    'tags' => $data['tags'],
                    'is_featured' => $data['is_featured'] ?? false,
                    'published_at' => $data['published_at'],
                    'status' => $data['published_at'] && now()->greaterThanOrEqualTo($data['published_at'])
                        ? 'published'
                        : 'draft',
                ]);

                // $berita->addSEO()->save();

                $version = ArticleVersion::create([
                    'berita_id' => $berita->id,
                    'title' => $data['title'],
                    'content' => json_encode($data['content']),
                    'thumbnail' => $data['thumbnail'],
                    'thumbnail_alt' => $data['thumbnail_alt'],
                    'version_number' => 1,
                ]);

                $berita->current_version_id = $version->id;
                $berita->save();

                BeritaSlug::create([
                    'berita_id' => $berita->id,
                    'slug' => $data['slug'],
                    'is_current' => true,
                    'created_at' => now(),
                ]);

                return $berita;
            });
        } catch (Throwable $e) {
            // Log full error for developers
            Log::error('Article creation failed', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
                'data' => $data,
            ]);


            // Rethrow a clean error (can also use custom exceptions)
            throw new Halt(); // ← this cleanly halts the process
        }
    }

    protected function afterCreate(): void
    {

        UpdateArticleSEOJob::dispatch($this->record);

        $title = $this->record->currentVersion->title;
        $schedule = $this->submittedData['published_at'] ?? null;

        Notification::make()
            ->success()
            ->title('Article has been scheduled to publish.')
            ->body(`The article $title will be published on $schedule.`)
            ->send();
        // if (isset($schedule) && now()->greaterThan($schedule)) {
        //     PublishScheduledArticleJob::dispatch($this->record->id)->delay($schedule);

        // }
    }

    protected function getSavedNotification(): ?Notification
    {
        return Notification::make()
            ->success()
            ->title('Article created')
            ->body('The article has been created successfully.');
    }

    protected function getRedirectUrl(): string
    {
        return static::getResource()::getUrl('index');
    }
}

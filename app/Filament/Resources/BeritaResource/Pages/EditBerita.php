<?php

namespace App\Filament\Resources\BeritaResource\Pages;

use Exception;
use Throwable;
use Filament\Actions;
use App\Models\BeritaSlug;
use Illuminate\Support\Str;
use App\Models\ArticleVersion;
use App\Jobs\UpdateArticleSEOJob;
use App\Models\BeritaSlugHistory;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Mews\Purifier\Facades\Purifier;
use Filament\Support\Exceptions\Halt;
use Illuminate\Database\Eloquent\Model;
use App\Jobs\PublishScheduledArticleJob;
use Filament\Notifications\Notification;
use Filament\Resources\Pages\EditRecord;
use App\Filament\Resources\BeritaResource;
use Carbon\Carbon;

class EditBerita extends EditRecord
{
    protected static string $resource = BeritaResource::class;

    protected string $originalDataHash = '';
    protected array $submittedData = [];

    protected function getHeaderActions(): array
    {
        return [
            Actions\ViewAction::make(),
            Actions\DeleteAction::make(),
            Actions\ForceDeleteAction::make(),
            Actions\RestoreAction::make(),
        ];
    }

    protected function mutateFormDataBeforeFill(array $data): array
    {
        $berita = $this->record;
        $version = $berita->currentVersion; // assuming berita->currentVersion is defined
        $seo = $berita->seo;
        $publishedAt = $berita->published_at
            ? $berita->published_at->copy()->timezone('Asia/Jakarta')->format('Y-m-d H:i')
            : null;
        return array_merge($data, [
            'title' => $version->title,
            'content' => json_decode($version->content ?? '[]', true),
            'thumbnail' => $version->thumbnail,
            'thumbnail_alt' => $version->thumbnail_alt,
            'seo.title' => $seo->title ?? '',
            'seo.description' => $seo->description ?? '',
            'seo.author' => $seo->author ?? '',
            'seo.robots' => $seo->robots ?? '',
            'published_at' => $publishedAt,
        ]);
    }

    protected function afterFill(): void
    {
        $state = $this->form->getState();
        ksort($state); // ensure consistent key order
        $this->originalDataHash = md5(json_encode($state));
    }

    protected function beforeSave(): void
    {
        $newState = $this->form->getState();

        // Optional: normalize arrays to avoid key ordering issues
        ksort($newState);
        $newHash = md5(json_encode($newState));

        if ($newHash === $this->originalDataHash) {
            Notification::make()
                ->title('No Changes Detected')
                ->info()
                ->body('The data has not been changed. No updates were made.')
                ->send();

            $this->halt();
        }
    }

    protected function mutateFormDataBeforeSave(array $data): array
    {
        $data['slug'] = Str::slug($data['title']);
        // $$data['published_at'] = Carbon::parse($data['published_at'], 'Asia/Jakarta')->timezone('UTC');

        $data['content'] = collect($data['content'])->map(function ($block) {
            if ($block['type'] === 'paragraph') {
                $block['data']['content'] = Purifier::clean($block['data']['content'], [
                    'HTML.Allowed' => 'p,b,strong,i,em,u,a[href],ul,ol,li,h1,h2,h3,blockquote,br,span',
                ]);
            }
            return $block;
        })->toArray();

        $this->submittedData = $data;

        return $data;
    }

    protected function handleRecordUpdate(Model $record, array $data): Model
    {
        try {
            return DB::transaction(function () use ($record, $data) {
                $currentSlug = $record->slugs()->where('is_current', true)->first();

                // if there's no slug set as the current slug or if the current slug is different
                // than the newly updated slug
                if (!$currentSlug || $currentSlug->slug !== $data['slug']) {

                    // find the if the newly updated slug already exists for the article
                    $existing = $record->slugs()->where('slug', $data['slug'])->first();


                    if (!$existing) {
                        // if the newly updated slug does not exists, insert the new slug
                        // after updating the previous slug's is_current to false
                        $record->slugs()->update(['is_current' => false]);

                        $record->slugs()->create([
                            'slug' => $data['slug'],
                            'is_current' => true,
                            'created_at' => now(),
                        ]);
                    } else {
                        // if it exists, update the existing slug is_current to true,
                        //  and the other slug to false/
                        $record->slugs()->where('slug', $data['slug'])->update(['is_current' => true]);
                        $record->slugs()->where('slug', '!=', $data['slug'])->update(['is_current' => false]);
                    }
                }

                // update the tags, and if the article wants to be featured
                $record->update([
                    'status' => $data['status'] ?? 'draft',
                    'is_featured' => $data['is_featured'],
                    'tags' => $data['tags'],
                    'published_at' => $data['published_at'],
                    'updated_at' => now(),
                ]);

                $lastVersion = $record->currentVersion;

                // create a new updated version of the article/berita
                $newVersion = ArticleVersion::create([
                    'berita_id' => $record->id,
                    'title' => $data['title'],
                    'content' => json_encode($data['content']),
                    'thumbnail' => $data['thumbnail'],
                    'thumbnail_alt' => $data['thumbnail_alt'],
                    'version_number' => $lastVersion->version_number + 1,
                ]);

                // set the current version of berita to the updated version
                $record->current_version_id = $newVersion->id;
                $record->save();

                return $record;
            });
        } catch (Throwable $e) {
            Log::error('Failed to update berita: ' . $e->getMessage());

            Notification::make()
                ->danger()
                ->title("Failed to update")
                ->body("An error occured when saving the article.")
                ->send();

            // Re-throw a more specific exception
            throw new Halt(); // ← this cleanly halts the process
        }
    }

    protected function afterSave(): void
    {
        Log::info('afterSave triggered for berita ID: ' . $this->record->id);

        UpdateArticleSEOJob::dispatch($this->record);

        if (isset($data['published_at']) && $data['published_at'] > now()) {
            PublishScheduledArticleJob::dispatch($this->record->id)->delay($data['published_at']);
        }

        // dd('afterSave triggered for berita ID: ' . $this->record->id);
    }

    protected function getSavedNotification(): ?Notification
    {
        return Notification::make()
            ->success()
            ->title('Article updated')
            ->body('The article has been updated successfully.');
    }

    protected function getRedirectUrl(): ?string
    {
        return static::getResource()::getUrl('index');
    }
}

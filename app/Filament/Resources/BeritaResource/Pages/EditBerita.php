<?php

namespace App\Filament\Resources\BeritaResource\Pages;

use Exception;
use Filament\Actions;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Log;
use Mews\Purifier\Facades\Purifier;
use Illuminate\Database\Eloquent\Model;
use Filament\Resources\Pages\EditRecord;
use App\Filament\Resources\BeritaResource;
use App\Models\ArticleVersion;
use App\Models\BeritaSlugHistory;
use Filament\Notifications\Notification;
use Illuminate\Support\Facades\DB;

class EditBerita extends EditRecord
{
    protected static string $resource = BeritaResource::class;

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

        return array_merge($data, [
            'title' => $version->title,
            'excerpt' => $version->excerpt,
            'content' => json_decode($version->content ?? '[]', true),
            'thumbnail' => $version->thumbnail,
            'thumbnail_alt' => $version->thumbnail_alt,
        ]);
    }

    protected function mutateFormDataBeforeSave(array $data): array
    {
        $data['slug'] = Str::slug(Str::limit($data['title'], 100));
        $data['content'] = collect($data['content'])->map(function ($block) {
            if ($block['type'] === 'paragraph') {
                $block['data']['content'] = Purifier::clean($block['data']['content'], [
                    'HTML.Allowed' => 'p,b,strong,i,em,u,a[href],ul,ol,li,h1,h2,h3,blockquote,br',
                ]);
            }
            return $block;
        })->toArray();

        return $data;
    }

    protected function handleRecordUpdate(Model $record, array $data): Model
    {
        try {
            return DB::transaction(function () use ($record, $data) {
                if ($record['slug'] !== $data['slug']) {
                    $slugHistory = BeritaSlugHistory::create([
                        'berita_id' => $record->id,
                        'old_slug' => $record['slug']
                    ]);
                }

                $record->update([
                    'slug' => $data['slug'],
                    'tags' => $data['tags'],
                    'is_featured' => $data['is_featured'],
                ]);

                $lastVersion = $record->currentVersion;

                $newVersion = ArticleVersion::create([
                    'berita_id' => $record->id,
                    'title' => $data['title'],
                    'excerpt' => $data['excerpt'],
                    'content' => json_encode($data['content']),
                    'thumbnail' => $data['thumbnail'],
                    'thumbnail_alt' => $data['thumbnail_alt'],
                    'meta_title' => Str::limit($data['title'], 100),
                    'meta_description' => Str::limit($data['excerpt'], 160),
                    'version_number' => $lastVersion->version_number + 1,
                    'meta_title' => Str::limit($data['title'], 100),
                    'meta_description' => Str::limit($data['excerpt'], 160),
                    'og_title' => $lastVersion['og_title'],
                    'og_description' => $lastVersion['og_description'],
                    'og_image' => $lastVersion['og_image'],
                    'canonical_url' => $lastVersion['canonical_url'],
                ]);

                $record->current_version_id = $newVersion->id;
                $record->save();

                // $record->currentVersion->update([
                //     'title' => $data['title'],
                //     'excerpt' => $data['excerpt'],
                //     'content' => json_encode($data['content']),
                //     'thumbnail' => $data['thumbnail'],
                //     'thumbnail_alt' => $data['thumbnail_alt'],
                //     'meta_title' => Str::limit($data['title'], 100),
                //     'meta_description' => Str::limit($data['excerpt'], 160),
                // ]);

                return $record;
            });
        } catch (Exception $e) {
            Log::error('Failed to update berita: ' . $e->getMessage());

            Notification::make()->danger()->title("Failed to update")->body("An error occured when saving the article.");

            // Re-throw a more specific exception
            throw new Exception('Error updating article: ' . $e->getMessage());
        }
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

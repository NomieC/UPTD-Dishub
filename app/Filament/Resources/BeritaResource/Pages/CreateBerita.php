<?php

namespace App\Filament\Resources\BeritaResource\Pages;

use App\Filament\Resources\BeritaResource;
use App\Models\ArticleVersion;
use Filament\Actions;
use Filament\Resources\Pages\CreateRecord;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Log;
use Filament\Notifications\Notification;
use App\Models\Berita;
use App\Models\BeritaSlug;
use Exception;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;
use Mews\Purifier\Facades\Purifier;

class CreateBerita extends CreateRecord
{
    protected static string $resource = BeritaResource::class;


    protected function mutateFormDataBeforeCreate(array $data): array
    {
        // Generate slug from title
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

    protected function handleRecordCreation(array $data): Model
    {
        try {
            return DB::transaction(function () use ($data) {
                $berita = Berita::create([
                    'slug' => $data['slug'],
                    'tags' => $data['tags'],
                    'is_featured' => $data['is_featured'] ?? false,
                    'published_at' => $data['published_at']
                ]);


                $version = ArticleVersion::create([
                    'berita_id' => $berita->id,
                    'title' => $data['title'],
                    'excerpt' => $data['excerpt'],
                    'content' => json_encode($data['content']),
                    'thumbnail' => $data['thumbnail'],
                    'thumbnail_alt' => $data['thumbnail_alt'],
                    'version_number' => 1,
                    'meta_title' => Str::limit($data['title'], 100),
                    'meta_description' => Str::limit($data['excerpt'], 160),
                    'og_title' => Str::limit($data['title'], 100),
                    'og_description' => Str::limit($data['excerpt'], 250),
                    'og_image' => $data['thumbnail'],
                    'canonical_url' => url('/berita/' . $data['slug']),
                ]);

                $berita->current_version_id = $version->id;
                $berita->save();

                BeritaSlug::create([
                    'berita_id' => $berita->id,
                    'slug' => $data['slug'],
                    'is_current' => true,
                    'created_at' => now(),
                ]);

                // dd($berita, $version);
                return $berita;
            });
        } catch (Exception $e) {
            // Log the exception
            Log::error('Failed to create berita: ' . $e->getMessage());

            // Re-throw a more specific exception
            throw new Exception('Error creating article: ' . $e->getMessage());
        }
    }

    protected function getRedirectUrl(): string
    {
        return static::getResource()::getUrl('index');
    }


    protected function getSavedNotification(): ?Notification
    {
        return Notification::make()
            ->success()
            ->title('Article created')
            ->body('The article has been created successfully.');
    }
}

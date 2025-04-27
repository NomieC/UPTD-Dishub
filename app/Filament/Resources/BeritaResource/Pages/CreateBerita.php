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
use App\Models\SeoMetadata;
use Exception;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;

class CreateBerita extends CreateRecord
{
    protected static string $resource = BeritaResource::class;

    protected function mutateFormDataBeforeCreate(array $data): array
    {
        // Generate slug from title
        $data['slug'] = Str::slug(Str::limit($data['title'], 70));

        if (empty($data['published_at'])) {
            $data['published_at'] = now();
        }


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
                    'content' => $data['content'],
                    'thumbnail' => $data['thumbnail'],
                    'version_number' => 1,
                ]);

                $berita->current_version_id = $version->id;
                $berita->save();

                $plainTextContent = strip_tags($data['content']);

                $seo_metadata = SeoMetadata::create([
                    'berita_version_id' => $version->id,
                    'meta_title' => Str::limit($data['title'], 60),
                    'meta_description' => Str::limit($data['excerpt'], 150),
                    'meta_keywords' => $this->generateKeywords($plainTextContent),
                    'og_title' => Str::limit($data['title'], 70),
                    'og_description' => Str::limit($data['excerpt'], 160),
                    'og_image' => $data['thumbnail'],
                    'canonical_url' => url('/article/' . $berita->slug),
                ]);

                Log::debug('Created Berita:', ['berita' => $berita]);


                return $berita;
            });
        } catch (Exception $e) {
            // Log the exception
            Log::error('Failed to create berita: ' . $e->getMessage());

            // Re-throw a more specific exception
            throw new \Exception('Error creating article: ' . $e->getMessage());
        }
    }

    protected function generateKeywords(string $content): string
    {
        // Extract important words from content
        $words = str_word_count($content, 1);
        $words = array_filter($words, function ($word) {
            return strlen($word) > 3; // Filter out short words
        });

        // Remove common words (this is a simple implementation - could be enhanced)
        $commonWords = ['this', 'that', 'then', 'than', 'they', 'them', 'their', 'there', 'these', 'those', 'with', 'from', 'have', 'were', 'what', 'when', 'where', 'which'];
        $words = array_diff($words, $commonWords);

        // Get most frequent words
        $wordCounts = array_count_values($words);
        arsort($wordCounts);

        // Take top 5-7 keywords
        $keywords = array_slice(array_keys($wordCounts), 0, 6);

        return implode(', ', $keywords);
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

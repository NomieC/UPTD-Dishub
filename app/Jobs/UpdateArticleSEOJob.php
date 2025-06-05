<?php

namespace App\Jobs;

use App\Models\Berita;
use Illuminate\Bus\Queueable;
use Illuminate\Support\Facades\Log;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Filament\Notifications\Notification;

class UpdateArticleSEOJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public Berita $berita;

    public $tries = 3;
    public $timeout = 30;

    public function __construct(Berita $berita)
    {
        $this->berita = $berita;
    }

    public function handle(): void
    {
        try {
            $existingSeo = $this->berita->seo ?? null;

            $defaultOgTitle = $existingSeo?->title ?? $this->berita->currentVersion->title ?? '';
            $defaultOgDescription = $existingSeo?->description ?? '';
            $imagePath = $this->berita->currentVersion->thumbnail ?? null;

            $updatedSeoData = [
                // Keep existing SEO fields intact, and update/add extra fields
                'title'            => $existingSeo?->title,
                'description'      => $existingSeo?->description,
                'author'           => $existingSeo?->author,
                'robots'           => $existingSeo?->robots,
                'image'            => $imagePath ? url('/storage/' . $imagePath) : null,
                'canonical_url'    => url('/berita/' . $this->berita->currentSlug->slug ?? ''),
                'openGraphTitle'   => $defaultOgTitle, // ✅ renamed to match column
                'twitter_card'     => 'summary_large_image',
                // 'tags' => [],
                'schema' => $this->berita->generateSchema(),
            ];

            // Clean out null values to avoid overwriting existing good data
            $filteredSeoData = array_filter($updatedSeoData, fn($value) => !is_null($value));

            $this->berita->seo()->updateOrCreate([], $filteredSeoData);

            Notification::make()
                ->success()
                ->title('SEO Updated')
                ->body('SEO metadata has been successfully updated for: ' . ($this->berita->currentVersion->title ?? '[Unknown Title]'))
                ->send();
        } catch (\Throwable $e) {
            Log::error('SEO Job Failed', [
                'berita_id' => $this->berita->id,
                'message'   => $e->getMessage(),
                'trace'     => $e->getTraceAsString(),
            ]);

            Notification::make()
                ->danger()
                ->title('SEO Update Failed')
                ->body('Failed to update SEO for: ' . ($this->berita->currentVersion->title ?? '[Unknown Title]'))
                ->send();

            throw $e; // allow retry
        }
    }
}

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

    public $tries = 3; // Retry 3 times

    public $timeout = 30; // Fail if takes longer than 10s

    /**
     * Create a new job instance.
     */
    public function __construct(Berita $berita)
    {
        $this->berita = $berita;
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        try {
            $seoData = [
                'og_title' => $this->berita->seo['title'] ?? $this->berita->currentVersion->title,
                'og_description' => $this->berita->seo['description'] ?? '',
                'og_image' => url('/storage/' . $this->berita->currentVersion->thumbnail),
                'canonical_url' => url('/berita/' . $this->berita->currentSlug->slug),
                'og_type' => 'article',
                'twitter_card' => 'summary_large_image',
            ];

            $this->berita->seo()->updateOrCreate([], $seoData);
            Notification::make()
                ->success()
                ->title('SEO Updated')
                ->body('SEO metadata has been successfully updated for: ' . $this->berita->currentVersion->title)
                ->send();
        } catch (\Throwable $e) {
            Log::error('SEO Job Failed', [
                'berita_id' => $this->berita->id,
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);
            Notification::make()
                ->danger()
                ->title('SEO Update Failed')
                ->body("Failed to update SEO for: " . $this->berita->currentVersion->title)
                ->send();

            // Optionally rethrow to trigger job retry/failure
            throw $e;
        }
    }
}

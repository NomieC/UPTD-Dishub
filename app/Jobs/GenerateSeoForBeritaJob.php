<?php

namespace App\Jobs;

use App\Models\ArticleVersion;
use App\Services\BeritaSeoGeneratorService;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;

class GenerateSeoForBeritaJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    /**
     * The number of times the job may be attempted.
     *
     * @var int
     */
    public int $tries = 3;

    /**
     * The number of seconds to wait before retrying the job.
     * Can be an array for custom backoff strategy.
     *
     * @var int|array
     */
    public int|array $backoff = [60, 180, 600]; // Example: 1 min, 3 mins, 10 mins

    /**
     * The Berita instance.
     *
     * @var \App\Models\ArticleVersion
     */
    public ArticleVersion $berita;

    /**
     * A flag to indicate if SEO generation should be forced even if data exists.
     *
     * @var bool
     */
    public bool $forceGeneration;

    /**
     * Create a new job instance.
     *
     * @param ArticleVersion $berita
     * @param bool $forceGeneration Whether to force generation if SEO data already exists.
     */
    public function __construct(ArticleVersion $berita, bool $forceGeneration = false)
    {
        $this->berita = $berita;
        $this->forceGeneration = $forceGeneration;
    }

    /**
     * Execute the job.
     *
     * @param BeritaSeoGeneratorService $seoService
     * @return void
     */
    public function handle(BeritaSeoGeneratorService $seoService): void
    {
        Log::info("GenerateSeoForBeritaJob started for Berita ID: {$this->berita->id}");

        // Reload the model to ensure we have the latest state, especially if the job was delayed.
        // Eager load the 'seo' relationship if it's not automatically handled by HasSEO.
        $this->berita->refresh(); // You might need ->load('seo') if refresh doesn't get it

        // Check if SEO data already exists and if we are not forcing generation
        if (!$this->forceGeneration && $this->berita->seo && !empty($this->berita->seo->title)) {
            Log::info("SEO data (title: '{$this->berita->seo->title}') already exists for Berita ID: {$this->berita->id}. Skipping generation as forceGeneration is false.");
            return;
        }

        // Check if essential content for SEO generation is present
        if (!method_exists($this->berita, 'getContentForSeo')) {
            Log::critical("Berita model (ID: {$this->berita->id}) is missing the getContentForSeo() method. Job cannot proceed.");
            $this->fail(new \BadMethodCallException("ArticleVersion model is missing getContentForSeo() method.")); // Mark job as failed
            return;
        }

        $contentForSeo = $this->berita->getContentForSeo(); // Call it once
        if (empty($this->berita->title) || empty($contentForSeo())) {
            Log::warning("Article ID: {$this->berita->id} is missing title or main content. Skipping SEO generation.");
            // Optionally, fail the job or just log and exit
            $this->fail(new \Exception("Berita ID: {$this->berita->id} is missing title or main content."));
            return;
        }

        try {
            // The updateArticleSeoHelper method in your service should handle
            // calling generateSeoForArticle and then updating the model.
            $success = $seoService->updateArticleSeoHelper($this->berita);

            if ($success) {
                Log::info("Successfully generated and saved SEO for Berita ID: {$this->berita->id}");
            } else {
                Log::error("BeritaSeoGeneratorService failed to update SEO for Berita ID: {$this->berita->id}. This job will be retried if attempts remain.");
                // Throw an exception to trigger Laravel's retry mechanism based on $tries and $backoff
                throw new \Exception("BeritaSeoGeneratorService reported failure for Berita ID: {$this->berita->id}");
            }
        } catch (\Throwable $e) {
            Log::error("Exception during SEO generation for Berita ID: {$this->berita->id}. Message: {$e->getMessage()}", [
                'exception' => $e,
                'trace' => $e->getTraceAsString() // Be cautious with logging full traces in production
            ]);

            // Release the job back to the queue for a retry if attempts are left
            // The exception thrown will also cause Laravel to retry based on $tries and $backoff
            // if ($this->attempts() < $this->tries) {
            //     $this->release( $this->backoff[$this->attempts() -1] ?? end($this->backoff) );
            // } else {
            //     $this->fail($e); // Mark as failed after max attempts
            // }
            throw $e; // Re-throw to let Laravel handle retries/failure
        }
    }

    /**
     * Handle a job failure.
     *
     * @param  \Throwable  $exception
     * @return void
     */
    public function failed(\Throwable $exception): void
    {
        Log::critical("GenerateSeoForBeritaJob has permanently failed for Berita ID: {$this->berita->id}", [
            'exception_message' => $exception->getMessage(),
        ]);
        // Send notification to admin, etc.
    }
}

<?php

namespace App\Observers;

use App\Jobs\GenerateSeoForBeritaJob;
use App\Models\ArticleVersion;
use Illuminate\Contracts\Events\ShouldHandleEventsAfterCommit;
use Illuminate\Support\Facades\Log;

class ArticleObserver implements ShouldHandleEventsAfterCommit
{
    /**
     * Handle the ArticleVersion "created" event.
     */
    public function created(ArticleVersion $articleVersion): void
    {
        Log::info("BeritaObserver: 'created' event fired for Berita ID: {$articleVersion->id}. Attempting to dispatch SEO generation job.");

        if (!method_exists($articleVersion, 'getContentForSeo')) {
            Log::critical("BeritaObserver: Berita model (ID: {$articleVersion->id}) is missing the getContentForSeo() method. Cannot dispatch SEO job.");
            return;
        }

        $contentForSeo = $articleVersion->getContentForSeo();
        if (!empty($articleVersion->title) && !empty($contentForSeo)) {
            GenerateSeoForBeritaJob::dispatch($articleVersion);
            Log::info("BeritaObserver: GenerateSeoForBeritaJob dispatched for Berita ID: {$articleVersion->id}.");
        } else {
            Log::warning("BeritaObserver: Skipped SEO job dispatch for newly created Berita ID: {$articleVersion->id} due to missing title or extractable content.");
        }
    }

    /**
     * Handle the ArticleVersion "updated" event.
     */
    public function updated(ArticleVersion $articleVersion): void
    {
        //
    }

    /**
     * Handle the ArticleVersion "deleted" event.
     */
    public function deleted(ArticleVersion $articleVersion): void
    {
        //
    }

    /**
     * Handle the ArticleVersion "restored" event.
     */
    public function restored(ArticleVersion $articleVersion): void
    {
        //
    }

    /**
     * Handle the ArticleVersion "force deleted" event.
     */
    public function forceDeleted(ArticleVersion $articleVersion): void
    {
        //
    }
}

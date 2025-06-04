<?php

namespace App\Jobs;

use App\Models\Berita;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\{InteractsWithQueue, SerializesModels};
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Support\Facades\Log;

class PublishScheduledArticleJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public $beritaId;

    public function __construct(int $beritaId)
    {
        $this->beritaId = $beritaId;
    }

    public function handle()
    {
        $berita = Berita::find($this->beritaId);

        if (!$berita || $berita->status !== 'draft') {
            return;
        }

        if ($berita->published_at && now()->greaterThanOrEqualTo($berita->published_at)) {
            $berita->update(['status' => 'published']);
            Log::info("Published berita ID {$berita->id} via job.");
        }
    }
}

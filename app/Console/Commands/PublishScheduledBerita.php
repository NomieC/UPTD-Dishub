<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\Berita;
use Carbon\Carbon;

class PublishScheduledBerita extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'publish:berita';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Publish scheduled Berita for release.';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $now = Carbon::now();

        $publishedCount = Berita::where('status', 'draft')
            ->whereNotNull('published_at')
            ->where('published_at', '<=', $now)
            ->update(['status' => 'published']);

        $this->info("{$publishedCount} Berita have been published successfully.");
        return Command::SUCCESS;
    }
}

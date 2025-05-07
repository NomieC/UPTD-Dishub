<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\SecurityLog;
use Illuminate\Support\Facades\Log;


class PurgeSecurityLogs extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'security:purge {--days= : Number of days to keep logs} {--batch=5000 : Batch size for deletion}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Purge security logs older than the specified number of days';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $days = $this->option('days') ?? config('logging.security_log_retention_days', 30);
        $batchSize = $this->option('batch');

        $this->info("Starting security log purge for logs older than {$days} days...");

        try {
            // Use the purge method from the model
            $totalDeleted = SecurityLog::purgeOlderThan($days, $batchSize);

            $this->info("Successfully purged {$totalDeleted} security logs older than {$days} days.");
            Log::info("Successfully purged {$totalDeleted} security logs older than {$days} days.");

            return Command::SUCCESS;
        } catch (\Exception $e) {
            $this->error("Failed to purge security logs: " . $e->getMessage());
            Log::error("Failed to purge security logs: " . $e->getMessage(), [
                'exception' => $e,
            ]);

            return Command::FAILURE;
        }
    }
}

<?php

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Rename column first
        Schema::table('article_access_logs', function (Blueprint $table) {
            $table->renameColumn('referrer', 'referer');
            $table->index(['berita_id', 'ip_address']);
            $table->string('user_agent', 1024)->change();
        });

        // Then alter the ip_address type using raw SQL
        DB::statement('ALTER TABLE article_access_logs ALTER COLUMN ip_address TYPE inet USING ip_address::inet');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Revert the ip_address back to VARCHAR(45)
        DB::statement('ALTER TABLE article_access_logs ALTER COLUMN ip_address TYPE VARCHAR(45)');

        // Roll back other changes
        Schema::table('article_access_logs', function (Blueprint $table) {
            $table->renameColumn('referer', 'referrer');
            $table->dropIndex(['berita_id', 'ip_address']);
            $table->string('user_agent')->change();
        });
    }
};

<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('berita', function (Blueprint $table) {
            $table->dropUnique(['slug']);
            $table->dropColumn('slug');
        });
        Schema::rename('berita_slug_history', 'berita_slug');

        Schema::table('berita_slug', function (Blueprint $table) {
            $table->renameColumn('old_slug', 'slug');
            $table->boolean('is_current')->default(false)->after('slug');
            $table->index(['slug', 'is_current']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // 1. Re-add slug column to berita
        Schema::table('berita', function (Blueprint $table) {
            $table->string('slug', 100)->unique()->after('id');
        });

        // 2. Revert changes to berita_slug table
        Schema::table('berita_slug', function (Blueprint $table) {
            $table->dropIndex(['slug', 'is_current']); // Drop composite index
            $table->dropColumn('is_current');          // Drop is_current column
            $table->renameColumn('slug', 'old_slug');  // Rename back to old_slug
        });

        // 3. Rename berita_slug table back to berita_slug_history
        Schema::rename('berita_slug', 'berita_slug_history');
    }
};

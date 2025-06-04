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
        Schema::table('berita_versions', function (Blueprint $table) {
            // Remove the 'excerpt' column from the 'berita_versions' table
            $table->string('title', 150)->change(); // Ensure title is set to 250 characters
            $table->dropColumn('excerpt');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('berita_versions', function (Blueprint $table) {
            $table->string('title', 250)->change(); // Revert title back to 100 characters
            $table->string('excerpt', 500)
                ->after('content')->nullable();
        });
    }
};

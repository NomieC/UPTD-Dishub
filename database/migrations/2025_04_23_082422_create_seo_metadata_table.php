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
        Schema::create('seo_metadata', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('berita_version_id');
            $table->string('meta_title', 70); // Optimal length for SEO title
            $table->string('meta_description', 160); // Optimal length for meta description
            $table->string('meta_keywords', 255)->nullable();
            $table->string('og_title', 95); // Facebook recommends 95 characters
            $table->string('og_description', 200); // Facebook recommends 200 characters
            $table->string('og_image')->nullable();
            $table->string('canonical_url');
            $table->string('twitter_card_type', 20)->default('summary_large_image');
            $table->json('structured_data')->nullable(); // For JSON-LD structured data

            $table->foreign('berita_version_id')->references('id')->on('berita_versions')->onDelete('cascade');

            // Index for performance
            $table->index('berita_version_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('seo_metadata');
    }
};

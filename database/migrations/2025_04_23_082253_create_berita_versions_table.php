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
        Schema::create('berita_versions', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('berita_id')->constrained('berita')->onDelete('cascade');
            $table->string('title', 100); // Optimized for SEO title length (55-70 chars)
            $table->string('excerpt', 250);
            $table->jsonb('content');
            $table->string('thumbnail')->nullable();
            $table->unsignedInteger('version_number');
            $table->boolean('is_published')->default(false);
            $table->foreignUuid('created_by_id')->nullable()->constrained('users')->nullOnDelete();
            $table->text('change_summary')->nullable(); // Summary of changes in this version
            $table->string('content_format', 16)->default('html'); // markdown, html, etc.
            $table->json('content_metadata')->nullable(); // Store additional metadata about content

            $table->string('meta_title', 100)->nullable(); // Optimized for SEO (if different from article title)
            $table->string('meta_description', 160)->nullable();
            $table->string('meta_keywords', 255)->nullable();
            $table->string('og_title', 100)->nullable(); // Facebook recommends 95 characters
            $table->string('og_description', 200)->nullable(); // Facebook recommends 200 characters
            $table->string('og_image')->nullable();
            $table->string('canonical_url', 255);
            $table->string('twitter_card_type', 20)->default('summary_large_image');
            $table->jsonb('structured_data')->nullable(); // For JSON-LD structured data
            $table->boolean('use_excerpt_as_meta_description')->default(true); // Flag to use excerpt if no meta_description
            $table->boolean('use_title_as_meta_title')->default(true); // Flag to use title if no meta_title

            $table->timestamps();

            // Ensure each version number is unique per article
            $table->unique(['berita_id', 'version_number']);

            // Indexes for performance
            $table->index('is_published');
            $table->index(['berita_id', 'is_published']); // For scoped queries

            $table->index('created_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('berita_versions');
    }
};

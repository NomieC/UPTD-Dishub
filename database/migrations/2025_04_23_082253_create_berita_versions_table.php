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
            $table->uuid('berita_id');
            $table->string('title', 100); // Optimized for SEO title length (55-70 chars)
            $table->string('excerpt', 200); // Changed to string with max SEO meta description length
            $table->longText('content');
            $table->string('thumbnail')->nullable();
            $table->integer('version_number')->unsigned();
            $table->boolean('is_published')->default(false);
            $table->timestamp('created_at')->useCurrent();
            $table->uuid('created_by_id')->nullable();
            $table->text('change_summary')->nullable(); // Summary of changes in this version
            $table->string('content_format', 16)->default('html'); // markdown, html, etc.
            $table->json('content_metadata')->nullable(); // Store additional metadata about content


            $table->foreign('berita_id')->references('id')->on('berita')->onDelete('cascade');

            // Ensure each version number is unique per article
            $table->unique(['berita_id', 'version_number']);

            // Indexes for performance
            $table->index('is_published');
            $table->index(['berita_id', 'is_published']); // Composite index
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

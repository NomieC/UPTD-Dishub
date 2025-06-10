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
            $table->string('title', 250)->change();           // Increase title from 100 to 150
            $table->string('excerpt', 500)->change();         // Increase excerpt from 250 to 500
            $table->string('thumbnail', 512)->nullable()->change();       // Increase thumbnail from 255 to 512
            $table->string('thumbnail_alt', 512)->nullable()->change();   // Increase thumbnail_alt from 255 to 512
            $table->dropColumn([
                'meta_title',
                'meta_description',
                'og_title',
                'og_description',
                'og_image',
                'canonical_url',
                'twitter_card_type',
                'use_excerpt_as_meta_description',
                'use_title_as_meta_title',
                'change_summary',
                'content_format',
                'content_metadata'
            ]);
        });

        Schema::table('berita_slug', function (Blueprint $table) {
            $table->string('slug', 250)->change();
        });
    }


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('berita_versions', function (Blueprint $table) {
            $table->string('title', 100)->change();
            $table->string('excerpt', 250)->change();
            $table->string('thumbnail', 255)->nullable()->change();
            $table->string('thumbnail_alt', 255)->nullable()->change();


            $table->text('change_summary')->nullable();
            $table->string('content_format', 16)->default('html'); // markdown, html, etc.
            $table->json('content_metadata')->nullable(); // Store additional metadata about content
            $table->string('meta_title', 100)->nullable();
            $table->string('meta_description', 160)->nullable();
            $table->string('og_title', 100)->nullable();
            $table->string('og_description', 250)->nullable();
            $table->string('og_image')->nullable();
            $table->string('canonical_url', 255)->nullable();
            $table->string('twitter_card_type', 20)->default('summary_large_image');
            $table->boolean('use_excerpt_as_meta_description')->default(true);
            $table->boolean('use_title_as_meta_title')->default(true);
        });

        Schema::table('berita_slug', function (Blueprint $table) {
            $table->string('slug', 100)->change();
        });
    }
};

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
        Schema::create('youtube', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('video_url')->unique();
            $table->string('video_id')->unique();
            $table->string('title');
            $table->text('description')->nullable();
            $table->string('thumbnail_url')->nullable();
            $table->jsonb('tags')->nullable();

            $table->boolean('show_on_home')->default(false);
            $table->boolean('show_on_news')->default(false);
            $table->integer('news_priority')->default(0);

            $table->float('trending_score')->default(0); // Calculated field
            $table->timestamp('published_at')->nullable();

            $table->timestamp('last_synced_at')->nullable(); // For batch updating


            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('youtube');
    }
};

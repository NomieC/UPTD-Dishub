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
        Schema::create('related_articles', function (Blueprint $table) {
            $table->uuid('article_id');
            $table->uuid('related_article_id');
            $table->float('score')->nullable();
            $table->primary(['article_id', 'related_article_id']);

            $table->foreign('article_id')->references('id')->on('berita')->cascadeOnDelete();
            $table->foreign('related_article_id')->references('id')->on('berita')->cascadeOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('related_articles');
    }
};

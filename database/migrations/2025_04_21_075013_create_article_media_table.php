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
        Schema::create('berita_media', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('berita_version_id')->constrained('berita_versions');
            $table->uuid('media_item_id');
            $table->string('caption_override')->nullable();
            $table->string('alignment')->nullable();
            $table->jsonb('display_attribute')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('berita_media');
    }
};

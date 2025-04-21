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
        Schema::create('beritas', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('slug')->unique();
            $table->uuid('current_version_id');
            $table->enum('status', ['draft', 'review', 'published', 'archived'])->default('draft');
            $table->string('thumbnail_id');
            $table->timestamp('published_at')->nullable();
            $table->softDeletes('deleted_at', precision: 0);
            $table->timestamps();

            $table->index('published_at');
            $table->index('status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('beritas');
    }
};

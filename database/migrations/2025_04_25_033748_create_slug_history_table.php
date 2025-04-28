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
        Schema::create('berita_slug_history', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('berita_id');
            $table->string('old_slug', 100);
            $table->timestamp('created_at')->useCurrent();

            $table->foreign('berita_id')->references('id')->on('berita')->onDelete('cascade');
            $table->unique('old_slug');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('berita_slug_history');
    }
};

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
            $table->foreignUuid('berita_id')->constrained('beritas')->onDelete('cascade');
            $table->integer('version');
            $table->string('thumbnail_id');
            $table->jsonb('content_json');
            $table->string('summary');
            $table->timestamps();

            $table->index(['berita_id', 'version']);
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

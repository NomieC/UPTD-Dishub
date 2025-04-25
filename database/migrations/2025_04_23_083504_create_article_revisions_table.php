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
        Schema::create('berita_revisions', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('berita_version_id');
            $table->uuid('created_by_id')->nullable();
            $table->timestamp('created_at')->useCurrent();
            $table->string('revision_type', 20); // e.g., "edit", "autosave", "review"
            $table->json('changes'); // Store diff or changes
            $table->text('notes')->nullable(); // Revision notes

            $table->foreign('berita_version_id')->references('id')->on('berita_versions')->onDelete('cascade');

            // Indexes
            $table->index('berita_version_id');
            $table->index('created_at');
            $table->index('revision_type');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('berita_revisions');
    }
};

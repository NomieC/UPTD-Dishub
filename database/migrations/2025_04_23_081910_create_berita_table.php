<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('berita', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('slug', 100)->unique();
            $table->string('status', 20)->default('draft'); // draft, published, archived, etc.
            $table->boolean('is_featured')->default(false);
            $table->integer('views')->default(0)->unsigned();
            $table->uuid('current_version_id')->nullable(); // Will add foreign key constraint later
            // $table->json('metadata')->nullable(); // For flexible additional metadata
            $table->jsonb('tags')->nullable();
            $table->timestamp('published_at')->nullable();
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('updated_at')->useCurrent()->useCurrentOnUpdate();
            $table->softDeletes();

            // Indexes for performance
            $table->index('status');
            $table->index('is_featured');
            $table->index('published_at');
            $table->index('views');
            $table->index('deleted_at');
        });
    }



    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('berita');
    }
};

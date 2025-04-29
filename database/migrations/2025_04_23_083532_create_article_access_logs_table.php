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
        Schema::create('article_access_logs', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('berita_id');
            $table->string('ip_address', 45)->nullable();
            $table->string('user_agent')->nullable();
            $table->string('referrer')->nullable();
            $table->timestamp('accessed_at')->useCurrent();
            $table->uuid('user_id')->nullable(); // If logged in
            $table->string('session_id')->nullable();

            $table->foreign('berita_id')->references('id')->on('berita')->onDelete('cascade');
            // $table->foreign('user_id')->references('id')->on('users')->onDelete('set null');

            // Indexes
            $table->index('berita_id');
            $table->index('accessed_at');
            $table->index('ip_address');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('article_access_logs');
    }
};

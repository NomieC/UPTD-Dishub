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
        Schema::create('security_logs', function (Blueprint $table) {
            $table->id();
            $table->string('ip_address'); // Will store full IP
            $table->string('url');
            $table->text('user_agent')->nullable();
            $table->string('method');
            $table->boolean('is_suspicious')->default(false);
            $table->text('notes')->nullable();
            $table->timestamps();

            // Add indices for better query and purging performance
            $table->index('created_at');
            $table->index(['ip_address', 'created_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('security_logs');
    }
};

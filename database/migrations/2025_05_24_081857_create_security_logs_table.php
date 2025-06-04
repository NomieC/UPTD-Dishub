<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up(): void
    {
        Schema::create('security_logs', function (Blueprint $table) {
            $table->id(); // Auto-incrementing BIGINT primary key
            $table->string('ip_address');
            $table->text('url');
            $table->text('user_agent')->nullable();
            $table->string('method', 10); // e.g., GET, POST, PUT, DELETE
            $table->boolean('is_suspicious')->default(false);
            $table->text('notes')->nullable();
            $table->timestamps(); // Adds created_at and updated_at columns
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down(): void
    {
        Schema::dropIfExists('security_logs');
    }
};

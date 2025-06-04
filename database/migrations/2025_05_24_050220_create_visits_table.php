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
        Schema::create('visits', function (Blueprint $table) {
            $table->id(); // This creates an auto-incrementing primary key 'id'
            $table->string('ip_address')->nullable();
            $table->text('url');
            $table->text('referrer')->nullable();
            $table->text('user_agent')->nullable();
            $table->string('device')->nullable(); // e.g., desktop, mobile, tablet
            // $table->foreignId('user_id')->nullable()->constrained()->onDelete('cascade'); // Optional: if you want to link visits to users
            $table->timestamps(); // This creates 'created_at' and 'updated_at' columns
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('visits');
    }
};

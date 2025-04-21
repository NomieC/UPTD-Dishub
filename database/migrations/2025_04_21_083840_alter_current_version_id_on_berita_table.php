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
        Schema::table('beritas', function (Blueprint $table) {
            // First make sure it's a UUID column (skip if already UUID)
            // $table->uuid('current_version_id')->change(); // Uncomment if needed

            // Add the foreign key constraint
            $table->foreign('current_version_id')
                ->references('id')
                ->on('berita_versions');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('beritas', function (Blueprint $table) {
            $table->dropForeign(['current_version_id']);
        });
    }
};

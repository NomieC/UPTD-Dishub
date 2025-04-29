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
        Schema::table('tags_column_on_berita', function (Blueprint $table) {
            DB::statement('CREATE INDEX tags_gin_index ON berita USING GIN (tags)');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('tags_column_on_berita', function (Blueprint $table) {
            DB::statement('DROP INDEX IF EXISTS tags_gin_index');
        });
    }
};

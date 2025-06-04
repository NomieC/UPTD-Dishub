<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('seo', function (Blueprint $table) {

            // OpenGraph Specific Fields
            // It's useful to place them logically after related existing fields or group them.
            $table->string('og_title')->nullable()->comment('OpenGraph title (overrides main title)')->after('image_alt');
            $table->longText('og_description')->nullable()->comment('OpenGraph description (overrides main description)')->after('og_title');
            $table->string('og_image')->nullable()->comment('OpenGraph image URL (overrides main image)')->after('og_description');
            $table->string('og_type')->nullable()->default('website')->comment('OpenGraph object type (e.g., website, article)')->after('og_image');

            // Twitter Card Specific Fields
            $table->string('twitter_card')->nullable()->default('summary_large_image')->comment('Twitter card type (e.g., summary, summary_large_image)')->after('og_type');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('seo', function (Blueprint $table) {
            $table->dropColumn([
                'og_title',
                'og_description',
                'og_image',
                'og_type',
                'twitter_card',
                // 'twitter_creator', // drop if added
            ]);
        });
    }
};

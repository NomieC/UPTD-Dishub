<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::dropIfExists('seo');

        Schema::create('seo', function (Blueprint $table) {
            $table->id();

            $table->uuidMorphs('model');

            $table->string('title')->nullable();
            $table->longText('description')->nullable();
            $table->string('author')->nullable();
            $table->string('image', 512)->nullable();
            $table->string('robots')->nullable();
            $table->string('canonical_url', 512)->nullable();

            $table->string('openGraphTitle')->nullable()->comment('OpenGraph title override');
            $table->string('twitter_card')->nullable()->default('summary_large_image')->comment('Twitter card type');

            $table->jsonb('tags')->nullable();
            $table->jsonb('schema')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('seo');

        Schema::create('seo', function (Blueprint $table) {
            $table->id();

            $table->uuidMorphs('model');

            $table->longText('description')->nullable();
            $table->string('title')->nullable();
            $table->string('image')->nullable();
            $table->string('author')->nullable();
            $table->string('robots')->nullable();
            $table->string('canonical_url')->nullable();

            $table->string('og_title')->nullable()->comment('OpenGraph title (overrides main title)');
            $table->longText('og_description')->nullable()->comment('OpenGraph description (overrides main description)');
            $table->string('og_image')->nullable()->comment('OpenGraph image URL (overrides main image)');
            $table->string('og_type')->nullable()->default('website')->comment('OpenGraph object type (e.g., website, article)');

            $table->string('twitter_card')->nullable()->default('summary_large_image')->comment('Twitter card type');

            $table->timestamps();
        });
    }
};

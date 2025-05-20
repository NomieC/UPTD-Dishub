<?php

namespace Database\Seeders;

use App\Models\ArticleAccessLog;
use App\Models\ArticleVersion;
use App\Models\Berita;
use Database\Factories\BeritaFactory;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\SeoMetadata;
use Faker\Factory as FakerFactory;


class BeritaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = FakerFactory::create();

        $articles = Berita::factory()->count(20)->afterCreating(function (Berita $berita) use ($faker) {
            $version = ArticleVersion::factory()
                ->create(['berita_id' => $berita->id]);

            $berita->update(['current_version_id' => $version->id]);

            SeoMetadata::factory()->create([
                'berita_version_id' => $version->id,
                'meta_title' => $version->title,
                'meta_description' => $version->excerpt,
                'og_title' => $version->title,
                'og_description' => $version->excerpt,
                'og_image' => $version->thumbnail,
                'canonical_url' => url('/berita/' . $berita->slug),
                'structured_data' => [
                    '@context' => 'https://schema.org',
                    '@type' => 'Article',
                    'headline' => $version->title,
                    'description' => $version->excerpt,
                    'image' => url($version->thumbnail),
                    'datePublished' => $version->created_at->format('c'),
                    'author' => [
                        '@type' => 'Person',
                        'name' => $faker->name(),
                    ],
                ],
            ]);

            ArticleAccessLog::factory()->count(3)->create([
                'berita_id' => $berita->id
            ]);
        })->create();
    }
}

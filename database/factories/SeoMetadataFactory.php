<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\SeoMetadata;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\SeoMetadata>
 */
class SeoMetadataFactory extends Factory
{
    protected $model = SeoMetadata::class;

    public function definition()
    {
        $title = $this->faker->sentence();

        return [
            'id' => Str::uuid(),
            'berita_version_id' => Str::uuid(), // Will typically be overridden
            'meta_title' => $title,
            'meta_description' => $this->faker->paragraph(),
            'meta_keywords' => implode(', ', $this->faker->words(5)),
            'og_title' => $title,
            'og_description' => $this->faker->paragraph(),
            'og_image' => null,
            'canonical_url' => $this->faker->url(),
            'twitter_card_type' => $this->faker->randomElement(['summary', 'summary_large_image']),
            'structured_data' => json_encode([
                '@context' => 'https://schema.org',
                '@type' => 'Article',
                'headline' => $title,
                'datePublished' => $this->faker->dateTimeThisYear()->format('c'),
                'author' => [
                    '@type' => 'Person',
                    'name' => $this->faker->name(),
                ]
            ]),
        ];
    }
}

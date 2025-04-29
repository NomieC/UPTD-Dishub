<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Berita;
use App\Models\ArticleVersion;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Berita>
 */
class BeritaFactory extends Factory
{
    protected $model = Berita::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $title = $this->faker->sentence();
        $slug = Str::slug($title);

        return [
            'id' => Str::uuid(),
            'slug' => $slug,
            'current_version_id' => null, // Will be updated after version creation
            'status' => $this->faker->randomElement(['draft', 'published', 'archived']),
            'is_featured' => $this->faker->boolean(20),
            'views' => $this->faker->numberBetween(0, 10000),
            'tags' => $this->faker->words(3),
            'published_at' => $this->faker->optional(70)->dateTimeThisYear(),
            'created_at' => $this->faker->dateTimeThisYear(),
            'updated_at' => $this->faker->dateTimeThisYear(),
            'deleted_at' => null,
        ];
    }

    public function published()
    {
        return $this->state(function (array $attributes) {
            return [
                'status' => 'published',
                'published_at' => $this->faker->dateTimeBetween('-1 year', 'now'),
            ];
        });
    }

    public function featured()
    {
        return $this->state(function (array $attributes) {
            return [
                'is_featured' => true,
            ];
        });
    }

    public function draft()
    {
        return $this->state(function (array $attributes) {
            return [
                'status' => 'draft',
                'published_at' => null,
            ];
        });
    }

    public function withCurrentVersion()
    {
        return $this->afterCreating(function (Berita $berita) {
            $version = ArticleVersion::factory()->create([
                'berita_id' => $berita->id,
            ]);

            $berita->update(['current_version_id' => $version->id]);
        });
    }
}

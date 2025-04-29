<?php

namespace Database\Factories;

use App\Models\ArticleVersion;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\ArticleVersion>
 */
class ArticleVersionFactory extends Factory
{
    protected $model = ArticleVersion::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $title = $this->faker->text(100);
        $content = $this->faker->paragraphs(5, true);

        return [
            'id' => Str::uuid(),
            'berita_id' => Str::uuid(), // Will typically be overridden
            'version_number' => $this->faker->numberBetween(1, 10),
            'title' => $title,
            'excerpt' => $this->faker->text(200),
            'content' => $content,
            'thumbnail' => 'storage/thumbnails/01JSVKEV4E5SBY97AC5BX7XD2P.jpeg',
            'content_format' => 'html',
            'content_metadata' => json_encode(['reading_time' => $this->faker->numberBetween(3, 15)]),
            'created_at' => $this->faker->dateTimeThisYear(),
        ];
    }
}

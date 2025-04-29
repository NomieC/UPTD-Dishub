<?php

namespace Database\Factories;

use App\Models\ArticleRevision;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\ArticleRevision>
 */
class ArticleRevisionFactory extends Factory
{
    protected $model = ArticleRevision::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'id' => Str::uuid(),
            'berita_version_id' => Str::uuid(), // Will typically be overridden
            'changes' => json_encode([
                'title' => [
                    'old' => $this->faker->sentence(),
                    'new' => $this->faker->sentence(),
                ],
                'content' => [
                    'old' => $this->faker->paragraph(),
                    'new' => $this->faker->paragraph(),
                ]
            ]),
            'created_at' => $this->faker->dateTimeThisYear(),
            'notes' => $this->faker->optional()->sentence(),
        ];
    }
}

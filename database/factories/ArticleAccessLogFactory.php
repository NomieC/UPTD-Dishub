<?php

namespace Database\Factories;

use App\Models\ArticleAccessLog;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\ArticleAccessLog>
 */
class ArticleAccessLogFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    protected $model = ArticleAccessLog::class;

    public function definition()
    {
        return [
            'id' => Str::uuid(),
            'berita_id' => Str::uuid(), // Will typically be overridden
            'ip_address' => $this->faker->ipv4(),
            'user_agent' => $this->faker->userAgent(),
            'referrer' => $this->faker->optional()->url(),
            'accessed_at' => $this->faker->dateTimeThisMonth(),
            'user_id' => $this->faker->optional(30)->uuid(),
            'session_id' => $this->faker->uuid(),
        ];
    }

    public function fromRegisteredUser()
    {
        return $this->state(function (array $attributes) {
            return [
                'user_id' => Str::uuid(),
            ];
        });
    }
}

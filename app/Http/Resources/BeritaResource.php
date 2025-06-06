<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class BeritaResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'slug' => $this->currentSlug->slug, // assuming slug is on the Berita model or eager loaded
            'title' => optional($this->currentVersion)->title,
            'thumbnail' => optional($this->currentVersion)->thumbnail,
            'thumbnail_alt' => optional($this->currentVersion)->thumbnail_alt,
            'views' => $this->views,
            'published_at' => $this->published_at,
            'created_at' => $this->created_at,
        ];
    }
}

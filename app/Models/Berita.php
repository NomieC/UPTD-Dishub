<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Berita extends Model
{
    protected $fillable = ['title', 'content', 'image', 'status'];

    protected static function boot()
    {
        parent::boot();
    
        static::deleting(function ($berita) {
            if ($berita->image) {
                $path = 'berita-images/' . basename($berita->image);
                if (Storage::disk('public')->exists($path)) {
                    Storage::disk('public')->delete($path);
                }
            }
        });
    }
}

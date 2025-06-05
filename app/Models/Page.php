<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use App\Models\Section;

class Page extends Model
{
    use HasFactory;

    protected $fillable = ['title', 'slug', 'status', 'is_published'];

    public function sections()
    {
        return $this->hasMany(Section::class)->orderBy('order');
    }
}
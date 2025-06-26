<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class MediaLibraryItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'media_id',
        'type',
        'title',
        'description'
    ];

    public function media(): BelongsTo
    {
        return $this->belongsTo(\Awcodes\Curator\Models\Media::class);
    }

    public function isDocumentation(): bool
    {
        return $this->type === 'documentation';
    }

    public function isProcedure(): bool
    {
        return $this->type === 'procedure';
    }
}

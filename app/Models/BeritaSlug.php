<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BeritaSlug extends Model
{
    use HasFactory, HasUuids;

    protected $table = "berita_slug";
    public $timestamps = false;
    protected $keyType = 'string';

    /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
        'berita_id',
        'slug',
        'is_current',
        'created_at',
    ];

    /**
     * The attributes that aren't mass assignable.
     *
     * @var array
     */
    protected $guarded = ['id'];


    /**
     * The attributes that should be cast.
     *
     * @var array
     */
    protected $casts = [
        'is_current' => 'boolean',
        'created_at' => 'datetime',
    ];

    /**
     * Scope a query to only include current slugs.
     */
    public function scopeCurrent($query)
    {
        return $query->where('is_current', true);
    }


    /**
     * Get the article this slug history belongs to.
     */
    public function berita()
    {
        return $this->belongsTo(Berita::class);
    }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class NavigationItem extends Model
{
    protected $fillable = [
        'label',
        'url',
        'image',
        'description',
        'order',
        'navigation_id',
        'parent_id',
    ];

    public function children()
    {
        return $this->hasMany(NavigationItem::class, 'parent_id')->orderBy('order');
    }

    public function parent()
    {
        return $this->belongsTo(NavigationItem::class, 'parent_id');
    }

    public function navigation()
    {
        return $this->belongsTo(Navigation::class);
    }
    protected static function booted()
{
    static::saving(function ($item) {
        if ($item->parent_id && !$item->navigation_id) {
            $item->navigation_id = optional($item->parent)->navigation_id;
        }
    });
}
}
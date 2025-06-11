<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class NavigationItem extends Model
{
    protected $fillable = [
        'label', 'url', 'order', 'parent_id', 'image', 'description'
    ];


    public function parent()
    {
        return $this->belongsTo(self::class, 'parent_id');
    }
}
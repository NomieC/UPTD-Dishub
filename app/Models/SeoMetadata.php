<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Support\Str;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class SeoMetadata extends Model
{
    use HasFactory, HasUuids;

    /**
     * Indicates if the IDs are auto-incrementing.
     *
     * @var bool
     */
    public $incrementing = false;

    /**
     * The "type" of the primary key ID.
     *
     * @var string
     */
    protected $keyType = 'string';

    /**
     * The attributes that aren't mass assignable.
     *
     * @var array
     */
    protected $guarded = ['id'];

    /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
        'berita_version_id',
        'meta_title',
        'meta_description',
        'meta_keywords',
        'og_title',
        'og_description',
        'og_image',
        'canonical_url',
        'twitter_card_type',
        'structured_data',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array
     */
    protected $casts = [
        'id' => 'string',
        'article_version_id' => 'string',
        'structured_data' => 'array',
    ];

    /**
     * Indicates if the model should be timestamped.
     *
     * @var bool
     */
    public $timestamps = false;

    /**
     * Boot the model.
     */
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($model) {
            if (empty($model->{$model->getKeyName()})) {
                $model->{$model->getKeyName()} = (string) Str::uuid();
            }
        });
    }

    /**
     * Get the article version this SEO metadata belongs to.
     */
    public function articleVersion()
    {
        return $this->belongsTo(ArticleVersion::class, 'berita_version_id');
    }

    /**
     * Get the article through the version.
     */
    public function article()
    {
        return $this->articleVersion->article();
    }

    /**
     * Get full meta tags array.
     */
    public function getMetaTags()
    {
        return [
            'title' => $this->meta_title,
            'description' => $this->meta_description,
            'keywords' => $this->meta_keywords,
            'og:title' => $this->og_title,
            'og:description' => $this->og_description,
            'og:image' => $this->og_image,
            'og:url' => $this->canonical_url,
            'twitter:card' => $this->twitter_card_type,
            'canonical' => $this->canonical_url,
        ];
    }
}

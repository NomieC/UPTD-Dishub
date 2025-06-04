<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use RalphJSmit\Laravel\SEO\Support\HasSEO;

class Berita extends Model
{
    use HasFactory, SoftDeletes, HasUuids, HasSEO;


    protected $table = 'berita';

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
        'status',
        'is_featured',
        'published_at',
        'tags',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array
     */
    protected $casts = [
        'id' => 'string',
        'current_version_id' => 'string',
        'views' => 'integer',
        'is_featured' => 'boolean',
        'published_at' => 'datetime',
        'deleted_at' => 'datetime',
        'tags' => 'array',
    ];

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
     * Get the current version of the article.
     */
    public function currentVersion()
    {
        return $this->belongsTo(ArticleVersion::class, 'current_version_id');
    }

    /**
     * Get all versions of the article.
     */
    public function versions()
    {
        return $this->hasMany(ArticleVersion::class);
    }

    /**
     * Get the topics associated with the article.
     */
    public function tags()
    {
        return $this->belongsToMany(Tag::class);
    }

    /**
     * Get the access logs for the article.
     */
    public function accessLogs()
    {
        return $this->hasMany(ArticleAccessLog::class);
    }

    /**
     * Get the slug history for the article.
     */
    public function slugs()
    {
        return $this->hasMany(BeritaSlug::class);
    }

    public function currentSlug()
    {
        return $this->hasOne(BeritaSlug::class)->where('is_current', true);
    }

    /**
     * Scope a query to only include published articles.
     */
    public function scopePublished($query)
    {
        return $query->where('status', 'published')
            ->whereNotNull('current_version_id')
            ->whereNotNull('published_at');
    }

    /**
     * Get the article's title (from current version).
     */
    public function getTitleAttribute()
    {
        return $this->currentVersion ? $this->currentVersion->title : null;
    }

    /**
     * Get the article's excerpt (from current version).
     */
    public function getExcerptAttribute()
    {
        return $this->currentVersion ? $this->currentVersion->excerpt : null;
    }

    /**
     * Get the article's content (from current version).
     */
    public function getContentAttribute()
    {
        return $this->currentVersion ? $this->currentVersion->content : null;
    }

    /**
     * Get the article's thumbnail (from current version).
     */
    public function getThumbnailAttribute()
    {
        return $this->currentVersion ? $this->currentVersion->thumbnail : null;
    }

    /**
     * Scope a query to filter by tag.
     */
    public function scopeWithTag($query, $tag)
    {
        return $query->whereJsonContains('tags', $tag);
    }

    /**
     * Scope a query to only include featured articles.
     */
    public function scopeFeatured($query)
    {
        return $query->where('is_featured', true);
    }

    /**
     * Get the URL for the article.
     */
    public function getUrlAttribute()
    {
        return url("/articles/{$this->slug}");
    }

    /**
     * Record an article view.
     */
    public function recordView($request)
    {
        $this->increment('views');

        return ArticleAccessLog::create([
            'article_id' => $this->id,
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
            'referrer' => $request->header('referer'),
            // 'user_id' => auth()->id(),
            'session_id' => session()->getId(),
        ]);
    }
}

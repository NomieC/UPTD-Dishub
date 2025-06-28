<?php

namespace App\Models;

use Illuminate\Support\Str;
use Illuminate\Support\Facades\Log;
use Illuminate\Database\Eloquent\Model;
use RalphJSmit\Laravel\SEO\Support\HasSEO;
use RalphJSmit\Laravel\SEO\Support\SEOData;
use RalphJSmit\Laravel\SEO\SchemaCollection;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;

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
        Log::info("Inside recordView, berita ID: " . $this->id);

        $articleLog = ArticleAccessLog::create([
            'berita_id' => $this->id,
            'ip_address' => $request->ip(),
            'user_agent' => substr($request->userAgent() ?? '', 0, 1024),
            'referer' => $request->header('referer'),
            // 'user_id' => auth()->id(),
            'session_id' => session()->getId(),
            'accessed_at' => now(),
        ]);

        $this->increment('views');

        return $articleLog;
    }

    public function relatedArticles()
    {
        return $this->belongsToMany(Berita::class, 'related_articles', 'article_id', 'related_article_id')
            ->with(['currentVersion']) // Eager load here
            ->withPivot('score')
            ->published();
    }

    public function relatedToThis()
    {
        return $this->belongsToMany(Berita::class, 'related_articles', 'related_article_id', 'article_id')
            ->withPivot('score');
    }

    public function getDynamicSEOData(): SEOData
    {
        $seo = $this->seo;

        // Normalize schema
        $schema = null;
        if ($seo?->schema instanceof SchemaCollection) {
            $schema = $seo->schema;
        } elseif (is_string($seo?->schema)) {
            Log::warning('Invalid schema value detected: expected SchemaCollection, got string. Ignoring.');
            $schema = null;
        }

        if (!$schema) {
            $schema = new SchemaCollection($this->generateSchema());
        }

        return new SEOData(
            title: $seo?->title ?: $this->currentVersion->title,
            description: $seo?->description ?: $this->currentVersion->excerpt,
            image: $seo?->image ?: url('/storage/' . $this->currentVersion->thumbnail),
            canonical_url: $seo?->canonical_url ?: url('/berita/' . $this->currentSlug->slug),
            openGraphTitle: $seo?->openGraphTitle ?? $seo?->title ?? $this->currentVersion->title,
            type: 'article',
            author: $seo?->author ?? $this->currentVersion->author ?? null,
            robots: $seo?->robots ?? 'index,follow',
            published_time: $this->published_at,
            schema: $schema,
        );
    }

    public function generateSchema(): array
    {
        return [
            '@context' => 'https://schema.org',
            '@type' => 'NewsArticle',
            'mainEntityOfPage' => [
                '@type' => 'WebPage',
                '@id' => url('/berita/' . $this->currentSlug->slug),
            ],
            'headline' => $this->currentVersion->title,
            'description' => $this->seo->description,
            'image' => url('/storage/' . $this->currentVersion->thumbnail),
            'author' => [
                '@type' => 'Person',
                'name' => $this->currentVersion->author ?? $this->seo->author ?? 'Dinas Perhubungan Kota Tangerang Selatan',
            ],
            'datePublished' => $this->published_at?->toIso8601String(),
            'dateModified' => $this->updated_at?->toIso8601String(),
            'publisher' => [
                '@type' => 'Organization',
                'name' => 'Dinas Perhubungan Kota Tangerang Selatan',
                'logo' => [
                    '@type' => 'ImageObject',
                    'url' => asset('images/Logo.png'),
                ],
            ]
        ];
    }
}

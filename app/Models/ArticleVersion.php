<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class ArticleVersion extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'berita_versions';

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
        'berita_id',
        'title',
        'excerpt',
        'content',
        'thumbnail',
        'thumbnail_alt',
        'version_number',
        'is_published',
        'created_by_id',
        'change_summary',
        'content_format',
        'estimated_read_minutes',
        'content_metadata',
        'meta_title',
        'meta_description',
        'og_title',
        'og_description',
        'og_image',
        'canonical_url',
    ];

    protected $casts = [
        'id' => 'string',
        'berita_id' => 'string',
        'is_published' => 'boolean',
        'version_number' => 'integer',
        'content_metadata' => 'array',
        'created_at' => 'datetime',
        'content' => 'array',
        // 'estimated_read_minutes' => 'integer',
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

            // Auto-increment version number if not specified
            if (empty($model->version_number)) {
                $latestVersion = self::where('berita_id', $model->article_id)
                    ->max('version_number');
                $model->version_number = $latestVersion ? $latestVersion + 1 : 1;
            }
        });
    }

    /**
     * Get the article this version belongs to.
     */
    public function berita()
    {
        return $this->belongsTo(Berita::class, 'berita_id');
    }

    /**
     * Get the user who created this version.
     */
    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by_id');
    }

    /**
     * Get the SEO metadata for this version.
     */
    public function seoMetadata()
    {
        return $this->hasOne(SeoMetadata::class, 'berita_versions_id');
    }

    /**
     * Get the revisions for this version.
     */
    public function revisions()
    {
        return $this->hasMany(ArticleRevision::class, 'berita_version_id');
    }

    /**
     * Check if this version is the current version of its article.
     */
    public function isCurrentVersion()
    {
        return $this->berita->current_version_id === $this->id;
    }

    /**
     * Make this version the current version of its article.
     */
    public function makeCurrentVersion()
    {
        $this->berita->update(['current_version_id' => $this->id]);

        return $this;
    }

    /**
     * Calculate and set the estimated read time based on content.
     * Average reading speed is about 200-250 words per minute.
     */
    public function calculateReadTime($wordsPerMinute = 225)
    {
        $wordCount = str_word_count(strip_tags($this->content));
        $this->estimated_read_minutes = ceil($wordCount / $wordsPerMinute);

        return $this;
    }

    /**
     * Publish this version.
     */
    public function publish()
    {
        $this->update(['is_published' => true]);

        $this->berita->update([
            'current_version_id' => $this->id,
            'status' => 'published',
            'published_at' => now(),
        ]);

        return $this;
    }
}

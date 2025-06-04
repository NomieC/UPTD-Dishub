<?php

namespace App\Models;

use Illuminate\Support\Str;
use App\Observers\ArticleObserver;
use Illuminate\Support\Facades\Log;
use Illuminate\Database\Eloquent\Model;
use RalphJSmit\Laravel\SEO\Support\HasSEO;
use RalphJSmit\Laravel\SEO\Support\SEOData;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Attributes\ObservedBy;

#[ObservedBy([ArticleObserver::class])]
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
        'content',
        'thumbnail',
        'thumbnail_alt',
        'version_number',
        'is_published',
        'created_by_id',
    ];

    protected $casts = [
        'id' => 'string',
        'berita_id' => 'string',
        'is_published' => 'boolean',
        'version_number' => 'integer',
        'created_at' => 'datetime',
        'content' => 'array',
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
     * Get the main content as plain text for SEO generation.
     * This attempts to extract text from a Filament ComponentsBuilder structure.
     *
     * @return string
     */
    public function getContentForSeo(): string
    {
        $plainTextParts = [];
        $contentData = $this->content;

        // 1. Handle cases where content might not be the expected array format initially
        if (is_string($contentData)) {
            Log::info("Berita title {$this->title}: 'content' is a string, attempting to decode as JSON.");
            $decodedJson = json_decode($contentData, true);
            if (json_last_error() === JSON_ERROR_NONE && is_array($decodedJson)) {
                $contentData = $decodedJson; // Successfully decoded string JSON
            } else {
                // If it's a string but not valid JSON, treat it as plain text content.
                Log::warning("Berita title {$this->title}: 'content' string is not valid JSON. Treating as plain text.");
                $cleanedText = trim(preg_replace('/\s*\n{3,}\s*/', "\n\n", strip_tags($contentData)));
                return Str::limit($cleanedText, 3500, '...'); // Early return
            }
        }

        // If after potential decoding, contentData is still not an array, it's an unusable format.
        if (!is_array($contentData)) {
            Log::warning("Berita ID {$this->id}: 'content' attribute is not an array after initial checks. Type: " . gettype($contentData) . ". Cannot extract structured content.");
            return ''; // Early return
        }

        // 2. Determine the actual array of blocks from the (now confirmed) $contentData array
        $blocks = null;
        if (isset($contentData['blocks']) && is_array($contentData['blocks'])) {
            // Handles structure like: { "blocks": [ {"type":"paragraph", ...}, ... ] }
            $blocks = $contentData['blocks'];
        } elseif (isset($contentData[0]['type']) && isset($contentData[0]['data'])) {
            // Handles structure like: [ {"type":"paragraph", ...}, ... ]
            $blocks = $contentData;
        } else {
            // Log if the array structure doesn't match known block patterns.
            // It might be an empty array, or a different structure not containing blocks.
            // An empty $blocks array will lead to an empty $plainTextPartsParts, which is fine.
            Log::info("Berita ID {$this->id}: 'content' array does not appear to contain a standard 'blocks' structure or direct block array. Content snapshot: " . Str::limit(json_encode($contentData), 200));
        }

        // 3. Process blocks if they were successfully identified
        if (is_array($blocks)) {
            foreach ($blocks as $block) {
                // Ensure $block is an array and has 'type' and 'data' keys, and 'data' is an array
                if (!is_array($block) || !isset($block['type']) || !isset($block['data']) || !is_array($block['data'])) {
                    Log::debug("Berita ID {$this->id}: Skipping malformed block in content.", ['block_snapshot' => Str::limit(json_encode($block), 100)]);
                    continue;
                }

                // Only process blocks with the type 'paragraph'
                if ($block['type'] === 'paragraph') {
                    if (isset($block['data']['content']) && is_string($block['data']['content'])) {
                        $plainTextParts[] = strip_tags($block['data']['content']);
                    } else {
                        Log::debug("Berita ID {$this->id}: 'paragraph' block found without string content in data.", ['block_data' => $block['data']]);
                    }
                }
                // Log::debug("Berita ID {$this->id}: Skipping block type '{$block['type']}' as only 'paragraph' blocks are processed for SEO content.");
            }
        }

        // 4. Combine extracted text parts and finalize
        $fullPlainText = implode("\n\n", $plainTextParts);
        $cleanedText = trim(preg_replace('/\s*\n{3,}\s*/', "\n\n", $fullPlainText));

        return $cleanedText;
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

<?php

namespace App\Http\Controllers;


use Illuminate\Foundation\Application;
use Inertia\Inertia;
use App\Models\Berita;
use App\Models\Youtube;
use App\Models\BeritaSlug;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Cache;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Throwable;

class BeritaController extends Controller
{
    public function index()
    {
        // $data = Cache::remember('berita_lists', now()->addMinutes(1), function () {
        //     $beritas = Berita::published()
        //         ->with(['currentVersion', 'currentSlug'])
        //         ->latest('published_at')
        //         ->withoutTrashed()
        //         ->get();

        //     return [
        //         'latest' => $beritas->take(10),
        //     ];
        // });

        // $featuredBerita = Berita::published()
        //     ->with(['currentVersion', 'currentSlug'])
        //     ->where('is_featured', true)
        //     ->latest('published_at')
        //     ->get();

        // $newsVideos = Youtube::getNewsVideos();     // Returns videos with show_on_news = true

        return Inertia::render('Berita/index', [
            // 'latestBerita' => $data['latest'],
            // 'featuredBerita' => $featuredBerita,
            // 'videos' => $newsVideos,
            'laravelVersion' => Application::VERSION,
            'phpVersion' => PHP_VERSION,
        ]);
    }

    public function show($slug)
    {
        try {
            // Attempt to find the slug record (current or historical)
            $slugRecord = BeritaSlug::where('slug', $slug)->firstOrFail();

            if (! $slugRecord->is_current) {
                $currentSlug = $slugRecord->berita->currentSlug->slug ?? null;

                if ($currentSlug) {
                    return redirect()->route('berita.show', $currentSlug, 301);
                }

                abort(404, 'Berita tidak ditemukan.');
            }

            // Fetch the article with the current version
            $berita = Berita::published()->with('currentVersion')->findOrFail($slugRecord->berita_id);

            $seoData = $berita->getDynamicSEOData();
            $seo = [
                'title' => $seoData->title,
                'description' => $seoData->description,
                'image' => $seoData->image,
                'canonical_url' => $seoData->canonical_url,
                'openGraphTitle' => $seoData->openGraphTitle,
                'type' => $seoData->type,
                'author' => $seoData->author,
                'robots' => $seoData->robots,
                'published_time' => $seoData->published_time,
                'twitter_card' => $seoData->twitterCard ?? 'summary_large_image', // default fallback
                'schema' => $seoData->schema
                    ? json_encode($seoData->schema->toArray(), JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE)
                    : null,
            ];            // dump($seo);
            // Fetch featured articles

            return Inertia::render('Berita/Berita', [
                'berita' => [
                    'id' => $berita->id,
                    'title' => $berita->currentVersion->title,
                    'content' => $berita->currentVersion->content,
                    'thumbnail' => $berita->currentVersion->thumbnail,
                    'thumbnail_alt' => $berita->currentVersion->thumbnail_alt,
                    'published_at' => $berita->published_at,
                    'tags' => $berita->tags,
                    'slug' => $slugRecord->slug,
                ],
                'seo' => $seo,
                // 'featuredBerita' => $featuredBerita,
                // 'beritaSchema' => generateBeritaSchema($berita),
                'slug' => $slug,
                'laravelVersion' => Application::VERSION,
                'phpVersion' => PHP_VERSION,
            ]);
        } catch (ModelNotFoundException $e) {
            abort(404, 'Berita tidak ditemukan.');
        } catch (\Throwable $e) {
            // Log unexpected errors and respond with 500 Internal Server Error
            Log::error('Error showing berita: ' . $e->getMessage());
            throw new HttpException(500, 'Terjadi kesalahan saat memuat berita.');
        }
    }
}

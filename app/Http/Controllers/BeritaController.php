<?php

namespace App\Http\Controllers;

use Exception;
use Inertia\Inertia;
use App\Models\Berita;
use App\Models\Youtube;
use App\Models\BeritaSlug;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use App\Models\ArticleAccessLog;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Redis;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Symfony\Component\HttpKernel\Exception\HttpException;

class BeritaController extends Controller
{
    public function index()
    {
        $data = Cache::remember('berita_lists', now()->addMinutes(10), function () {
            $beritas = Berita::published()
                ->with(['currentVersion', 'currentSlug'])
                ->latest('published_at')
                ->withoutTrashed()
                ->get();

            return [
                'latest' => $beritas->take(10),
            ];
        });

        $featuredBerita = Berita::published()
            ->with(['currentVersion', 'currentSlug'])
            ->where('is_featured', true)
            ->latest('published_at')
            ->get();

        $newsVideos = Youtube::getNewsVideos();     // Returns videos with show_on_news = true

        return Inertia::render('Berita/index', [
            'latestBerita' => $data['latest'],
            'featuredBerita' => $featuredBerita,
            'videos' => $newsVideos,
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
            $berita = Berita::with('currentVersion')->findOrFail($slugRecord->berita_id);

            // Fetch featured articles
            $featuredBerita = Berita::published()
                ->with('currentVersion')
                ->where('is_featured', true)
                ->latest('published_at')
                ->take(5)
                ->get();

            return Inertia::render('Berita/Berita', [
                'berita' => $berita,
                'featuredBerita' => $featuredBerita,
                'beritaSchema' => generateBeritaSchema($berita),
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

    public function track(Request $request, $slug)
    {
        try {
            // Resolve slug
            $slugRecord = BeritaSlug::where('slug', $slug)->firstOrFail();

            if (!$slugRecord->is_current) {
                return response()->json(['message' => 'Berita tidak ditemukan.'], 404);
            }

            $berita = $slugRecord->berita;

            $ip = $request->ip();
            $userAgent = substr($request->userAgent() ?? '', 0, 1024);
            $referer = $request->headers->get('referer');

            // Check recent view (30 mins cooldown)
            $recentView = ArticleAccessLog::where('berita_id', $berita->id)
                ->where('ip_address', $ip)
                ->where('user_agent', $userAgent)
                ->where('accessed_at', '>=', now()->subMinutes(30))
                ->exists();


            if (!$recentView) {
                // Increment view count atomically
                $berita->increment('views');

                // Log the detailed access info
                ArticleAccessLog::create([
                    'berita_id' => $berita->id,
                    'ip_address' => $ip,
                    'user_agent' => $userAgent,
                    'referer' => $referer,
                    'user_id' => null,  // anonymous
                    'session_id' => null,
                    'accessed_at' => now(),
                ]);
            }

            return response()->json(['message' => 'View tracked successfully']);
        } catch (ModelNotFoundException $e) {
            return response()->json(['message' => 'Article not found'], 404);
        } catch (\Throwable $e) {
            Log::error('Failed to track article view: ' . $e->getMessage());
            return response()->json(['message' => 'Internal server error'], 500);
        }
    }
}

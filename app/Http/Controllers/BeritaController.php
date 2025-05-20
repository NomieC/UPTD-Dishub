<?php

namespace App\Http\Controllers;

use App\Models\Berita;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;
use App\Models\Youtube;
use Inertia\Inertia;

class BeritaController extends Controller
{
public function index()
    {
        $data = Cache::remember('berita_lists', now()->addMinutes(10), function () {
            $beritas = Berita::published()
                ->with('currentVersion')
                ->latest('published_at')
                ->withoutTrashed()
                ->get();

            return [
                'latest' => $beritas->take(10),
            ];
        });

        $featuredBerita = Berita::published()
            ->with('currentVersion')
            ->where('is_featured', true)
            ->latest('published_at')
            ->get();

        $newsVideos = Youtube::getNewsVideos();     // Returns up to 3 videos with show_on_news = true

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
        $berita = Berita::with('currentVersion')->where('slug', $slug)->firstOrFail();

        $featuredBerita = Berita::published()
            ->with('currentVersion')
            ->where('is_featured', true)
            ->latest('published_at')
            ->take(5)
            ->get();

        // dump($berita);
        return Inertia::render('Berita/Berita', [
            'berita' => $berita,
            'featuredBerita' => $featuredBerita,
            'beritaSchema' => generateBeritaSchema($berita),
            'laravelVersion' => Application::VERSION,
            'phpVersion' => PHP_VERSION,
        ]);
    }
}

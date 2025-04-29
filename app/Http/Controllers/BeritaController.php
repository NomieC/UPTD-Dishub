<?php

namespace App\Http\Controllers;

use App\Models\Berita;
use Inertia\Inertia;
use Illuminate\Foundation\Application;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class BeritaController extends Controller
{
    public function index()
    {
        // Fetch the data from cache, if none then query the database
        $data = Cache::remember('berita_lists', now()->addMinutes(10), function () {
            $beritas = Berita::published()
                ->with('currentVersion')
                ->latest('published_at')
                ->get();

            return [
                'latest' => $beritas->take(10),
                'featured' => $beritas->where('is_featured', true)->take(5),
            ];
        });

        // dump($data);
        // foreach ($data['latest'] as $berita) {
        //     dump($berita->currentVersion);
        // }

        return Inertia::render('Berita/index', [
            'latestBerita' => $data['latest'],
            'featuredBerita' => $data['featured'],
            'laravelVersion' => Application::VERSION,
            'phpVersion' => PHP_VERSION,
        ]);
    }

    public function show($slug)
    {
        $berita = Berita::where('slug', $slug)
            ->with('currentVersion')
            ->firstOrFail();

        return Inertia::render('Berita/Berita', [
            'berita' => $berita,
            'laravelVersion' => Application::VERSION,
            'phpVersion' => PHP_VERSION,
        ]);
    }
}

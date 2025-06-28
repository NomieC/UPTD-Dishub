<?php

use Inertia\Inertia;
use App\Models\Berita;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Route;
use Illuminate\Foundation\Application;
use App\Http\Controllers\BeritaController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\PublicPageController;
use Illuminate\Support\Facades\Artisan;

Route::get('/test-backup', function () {
    $pathToLaravel = 'C:\application\dishub\UPTD-Dishub';
    $command = "cd \"$pathToLaravel\" && php artisan backup:run";
    exec($command, $output, $exitCode);

    return "<pre>Exit code: $exitCode\n" . implode("\n", $output) . "</pre>";
});

Route::prefix('berita')->group(function () {
    Route::get('/', [BeritaController::class, 'index'])->name('berita.index');
    Route::get('/{slug}', [BeritaController::class, 'show'])->name('berita.show');
});
Route::get('/{slug}', [PublicPageController::class, 'show']);

Route::get('/{slug}', function ($slug) {
    return Inertia::render('Main_Page/Main_CMS', [
        'slug' => $slug,
    ]);
})->where('slug', '.*');


Route::get('/', function () {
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

    return Inertia::render('Main_Page/Index', [
        'latestBerita' => $data['latest'],
        'featuredBerita' => $featuredBerita,
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);

    //     return Inertia::render('Main_Page/Main_CMS', [
    //         'latestBerita' => $data['latest'],
    //         'featuredBerita' => $featuredBerita,
    //         'laravelVersion' => Application::VERSION,
    //         'phpVersion' => PHP_VERSION,
    //     ]);
});
Route::get('/visimisi', function () {
    return Inertia::render('VisiMisi/Index', [
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});
Route::get('/dokumentasi', function () {
    return Inertia::render('Dokumentasi/index', [
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/tentangkami', function () {
    return Inertia::render('TentangKami/Index', [
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/bookir', function () {
    return Inertia::render('Bookir/Index', [
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/sop', function () {
    return Inertia::render('Pelayanan/index', [
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});


Route::prefix('berita')->group(function () {
    Route::get('/', [BeritaController::class, 'index'])->name('berita.index');
    Route::get('/{slug}', [BeritaController::class, 'show'])->name('berita.show');
});

Route::get('/ppid', function () {
    return Inertia::render('PpidSop/index', [
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/sejarah', function () {
    return Inertia::render('Sejarah/index', [
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

// Route::get('/beritapage', function () {
//     return Inertia::render('Berita/Berita', [
//         'laravelVersion' => Application::VERSION,
//         'phpVersion' => PHP_VERSION,
//     ]);
// });

Route::get('/logindulubang', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__ . '/auth.php';

use App\Models\Page;

Route::get('/{slug}', function ($slug) {
    // 1. Cek apakah slug ada di halaman CMS (prioritaskan CMS)
    $page = Page::where('slug', $slug)
        ->where('is_published', true)
        ->where('status', 'published')
        ->first();

    if ($page) {
        return Inertia::render('Main_Page/Main_CMS', [
            'slug' => $slug,
        ]);
    }

    // 2. Kalau tidak ada di CMS, cek ke halaman statis
    $staticPages = [
        'visi-misi' => 'VisiMisi/Index',
        'bookir' => 'Bookir/Index',
        'about-us' => 'TentangKami/index',
        'sop' => 'Pelayanan/index',
        'ppid' => 'PpidSop/index',
        'dokumentasi' => 'Dokumentasi/index',
        'tentangkami' => 'TentangKami/index',
        'sejarah' => 'Sejarah/index',
        'berita' => 'Berita/Berita',
        
    ];

    if (array_key_exists($slug, $staticPages)) {
        return Inertia::render($staticPages[$slug], [
            'laravelVersion' => Application::VERSION,
            'phpVersion' => PHP_VERSION,
        ]);
    }

    // 3. Kalau tidak ditemukan sama sekali
    abort(404, 'Halaman tidak ditemukan');
});

Route::prefix('berita')->group(function () {
    Route::get('/', [BeritaController::class, 'index'])->name('berita.index');
    Route::get('/{slug}', [BeritaController::class, 'show'])->name('berita.show');
});

<?php

use App\Services\NavService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\BeritaController;
use App\Http\Controllers\PublicPageController;
use App\Http\Controllers\Api\YoutubeController;
use App\Http\Controllers\MediaLibraryController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get('/youtube-videos', [YoutubeController::class, 'index']);

Route::prefix('berita')->controller(BeritaController::class)->group(function () {
    Route::get('/recent', 'recent');
    Route::get('/featured', 'featured');
    Route::get('/{id}/related', 'related'); // existing
    Route::get('/videos', 'videos');
    Route::post('/{slug}/track-view', 'track');  // existing
});

Route::get('/media-library/documentation', [MediaLibraryController::class, 'documentation']);
Route::get('/media-library/procedures', [MediaLibraryController::class, 'procedures']);

Route::get('/ping', function () {
    return response()->json(['status' => 'ok']);
});

Route::get('/navlinks', function () {
    return response()->json(NavService::getNavLinks());
});

Route::middleware('api')->get('/pages/{slug}', [PublicPageController::class, 'show']);

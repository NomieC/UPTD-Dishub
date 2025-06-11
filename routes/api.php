<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\BeritaController;
use App\Http\Controllers\Api\YoutubeController;
use App\Http\Controllers\PublicPageController;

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
Route::get('/ping', function () {
    return response()->json(['status' => 'ok']);
});

Route::middleware('api')->get('/pages/{slug}', [PublicPageController::class, 'show']);

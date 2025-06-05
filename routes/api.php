<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\BeritaController;
use App\Http\Controllers\Api\YoutubeController;
use App\Http\Controllers\PublicPageController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::middleware('api')->post('/berita/{slug}/track-view', [BeritaController::class, 'track']);
Route::get('/youtube-videos', [YoutubeController::class, 'index']);

Route::get('/ping', function () {
    return response()->json(['status' => 'ok']);
});

Route::middleware('api')->get('/pages/{slug}', [PublicPageController::class, 'show']);
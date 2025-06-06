<?php

namespace App\Http\Controllers\Api;

use App\Models\Youtube;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class YoutubeController extends Controller
{
    public function index(Request $request)
    {
        $filter = $request->query('filter');

        $query = Youtube::query();

        if ($filter === 'home') {
            $query->where('show_on_home', true);
        }

        $videos = $query->orderByDesc('published_at')->get()->map(function ($video) {
            return [
                'id' => $video->id,
                'youtubeId' => $video->video_id,
                'title' => $video->title,
                'description' => $video->description,
                'thumbnail' => $video->thumbnail_url,
                'news_priority' => $video->news_priority,
            ];
        });

        return response()->json([
            'data' => $videos,
        ]);
    }
}

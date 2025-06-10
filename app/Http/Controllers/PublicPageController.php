<?php

namespace App\Http\Controllers;

use App\Models\Page;
use Illuminate\Http\Request;

class PublicPageController extends Controller
{
    public function show($slug)
    {
        $page = Page::where('slug', $slug)
            ->where('status', 'published')
            ->where('is_published', true)
            ->with(['sections' => function ($query) {
                $query->orderBy('order');
            }])
            ->first();

        if (!$page) {
            return response()->json([
                'message' => 'Page not found',
            ], 404);
        }

        return response()->json([
            'title' => $page->title,
            'slug' => $page->slug,
            'sections' => $page->sections,
        ]);
    }
}

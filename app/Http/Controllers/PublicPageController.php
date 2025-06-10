<?php

namespace App\Http\Controllers;

use App\Models\Page;
use Illuminate\Http\Request;

class PublicPageController extends Controller
{
    public function show($slug)
    {
        $page = Page::where('slug', $slug)
            ->where('is_published', true)
            ->with(['sections' => function ($query) {
                $query->orderBy('order');
            }])
            ->firstOrFail();

        return response()->json([
            'title' => $page->title,
            'slug' => $page->slug,
            'sections' => $page->sections,
        ]);
    }
}
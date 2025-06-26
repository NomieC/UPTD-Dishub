<?php

namespace App\Http\Controllers;

use App\Models\Page;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\App;

class PublicPageController extends Controller
{
    public function show($slug)
    {
        $query = Page::with(['sections' => function ($query) {
            $query->orderBy('order');
        }])->where('slug', $slug);

        // Jika bukan admin (atau bukan request dari panel), batasi akses ke published + is_published
        if (!request()->boolean('preview') && !(Auth::check() && Auth::user()?->is_admin)) {
            $query->where('status', 'published')->where('is_published', true);
        }

        $page = $query->first();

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

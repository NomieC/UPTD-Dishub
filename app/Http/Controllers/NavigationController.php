<?php

namespace App\Http\Controllers;

use App\Models\Navigation;

class NavigationController extends Controller
{
    public function index()
    {
        $defaultNavs = collect([
            ['name' => 'Beranda', 'link' => '/'],
            ['name' => 'Berita', 'link' => '/berita'],
            ['name' => 'Tentang Kami', 'link' => '/aboutus'],
        ]);

        $navigation = Navigation::first();

        $topLevelItems = $navigation->items()
            ->whereNull('parent_id')
            ->with('children')
            ->orderBy('order')
            ->get();

        return response()->json(
            $topLevelItems->map(function ($item) {
                return [
                    'name' => $item->label,
                    'link' => $item->url,
                    'megaMenu' => $item->children->map(fn($child) => [
                        'title' => $child->label,
                        'link' => $child->url,
                        'description' => $child->description ?? '',
                        'image' => $child->image ?? '',
                    ]),
                ];
            })
        );

        $merged = $defaultNavs
            ->keyBy('name')
            ->merge($cmsNavs->keyBy('name'))
            ->union($cmsNavs->keyBy('name'))
            ->values();

        return response()->json($merged);
    }
}

<?php

namespace App\Services;

use App\Models\Navigation;

class NavService
{
    public static function getNavLinks()
    {
        // Default navlinks
        $defaultNavs = collect([
            [
                'name' => 'Beranda',
                'link' => '/',
            ],
            [
                'name' => 'Berita',
                'link' => '/berita',
            ],
            [
                'name' => 'Tentang Kami',
                'link' => '/tentangkami',
            ],
        ]);

        $navigation = Navigation::with('subNavigations')->whereNull('parent_id')->get();

        if (!$navigation) {
            return $defaultNavs->toArray();
        }

        return $navigation;
            // ->whereNull('parent_id') // hanya nav utama
            // ->map(function ($item) {
            //     return [
            //         'name' => $item->label,
            //         'link' => $item->url,
            //         'megaMenu' => $item->children->map(fn($child) => [
            //             'title' => $child->label,
            //             'link' => $child->url,
            //             'description' => '',
            //             'image' => '/images/debug.jpg',
            //         ])->toArray(),
            //     ];
            // });

        // Merge dengan default, CMS akan override jika label-nya sama
        // $merged = $defaultNavs
        //     ->keyBy('name')
        //     ->merge($cmsNavs->keyBy('name'))
        //     ->union($cmsNavs->keyBy('name')) // tambahkan item baru dari CMS
        //     ->values();

        // return $merged->toArray();
    }
}

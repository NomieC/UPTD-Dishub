<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\MediaLibraryItem;

class MediaLibraryController extends Controller
{
    public function documentation(Request $request)
    {
        return $this->fetchMediaByType('documentation', $request);
    }

    public function procedures(Request $request)
    {
        return $this->fetchMediaByType('procedure', $request);
    }

    private function fetchMediaByType(string $type, Request $request)
    {
        $perPage = $request->get('per_page', 12);

        $items = MediaLibraryItem::with('media')
            ->where('type', $type)
            ->latest()
            ->get()
            ->map(function ($item) {
                return [
                    'id'          => $item->id,
                    'title'       => $item->title,
                    'description' => $item->description,
                    'type'        => $item->type,
                    'media_url'   => optional($item->media)->url,
                    'media_type'  => optional($item->media)->type,
                ];
            });

        return response()->json([
            'message' => ucfirst($type) . ' media fetched successfully.',
            'data' => $items,
        ]);
    }
}

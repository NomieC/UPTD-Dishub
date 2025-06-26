<?php

namespace App\Filament\Resources\MediaLibraryItemResource\Pages;

use App\Filament\Resources\MediaLibraryItemResource;
use Filament\Actions;
use Filament\Resources\Pages\Page;

class ListMediaLibraryItems extends Page
{
    protected static string $resource = MediaLibraryItemResource::class;

    protected static string $view = 'filament.resources.media-library-item-resource.pages.list-media-library-items';

    public function getGroupedPaginatedRecords(): array
    {
        $types = \App\Models\MediaLibraryItem::distinct()->pluck('type');

        $groups = [];

        foreach ($types as $type) {
            $groups[$type] = \App\Models\MediaLibraryItem::with('media')
                ->where('type', $type)
                ->latest()
                ->paginate(6, ['*'], $type); // Unique page name per group
        }

        return $groups;
    }
}

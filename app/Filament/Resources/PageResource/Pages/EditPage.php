<?php

namespace App\Filament\Resources\PageResource\Pages;

use App\Filament\Resources\PageResource;
use Filament\Resources\Pages\EditRecord;
use Pboivin\FilamentPeek\Pages\Concerns\HasPreviewModal;
use Filament\Actions;
use Pboivin\FilamentPeek\Pages\Actions\PreviewAction;

class EditPage extends EditRecord
{
    use HasPreviewModal;

    protected static string $resource = PageResource::class;

    protected function getPreviewModalUrl(): ?string
    {
        return url('/' . $this->record->slug);
    }

    protected function getHeaderActions(): array
    {
        return [
            PreviewAction::make(),

            Actions\DeleteAction::make(),
        ];
    }
}

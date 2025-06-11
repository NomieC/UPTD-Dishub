<?php

namespace App\Filament\Resources\NavigationResource\RelationManagers;

use Filament\Forms;
use Filament\Tables;
use Filament\Resources\RelationManagers\RelationManager;
use App\Models\NavigationItem;

class NavigationItemRelationManager extends RelationManager
{
    protected static string $relationship = 'items';
    protected static ?string $title = 'Menu Items';

    public function form(Forms\Form $form): Forms\Form
    {
        return $form->schema([
            Forms\Components\TextInput::make('label')->label('Nama Menu')->required(),
            Forms\Components\TextInput::make('url')->label('URL')->required(),
            Forms\Components\TextInput::make('order')->label('Urutan')->numeric()->default(0),
            Forms\Components\Textarea::make('description')->label('Deskripsi'),
            Forms\Components\FileUpload::make('image')->label('Gambar'),
            // Tambahkan form untuk children seperti ini
            Forms\Components\Repeater::make('children')
                ->schema([
                    Forms\Components\TextInput::make('label')->label('Child Label')->required(),
                    Forms\Components\TextInput::make('url')->label('Child URL')->required(),
                    Forms\Components\TextInput::make('order')->label('Child Order')->numeric()->default(0),
                ])
                ->collapsible()
                ->defaultItems(0),
        ]);
    }

    public function save()
    {
        // Memastikan bahwa data disimpan dengan benar
        $data = $this->form->getState();
        
        // Membuat atau memperbarui NavigationItem
        $navigationItem = NavigationItem::create([
            'label' => $data['label'],
            'url' => $data['url'],
            'order' => $data['order'],
            'description' => $data['description'],
            'image' => $data['image'] ?? null, // Opsional jika ada gambar
        ]);

        // Simpan children
        foreach ($data['children'] as $child) {
            $navigationItem->children()->create([
                'label' => $child['label'],
                'url' => $child['url'],
                'order' => $child['order'],
            ]);
        }

        // Setelah berhasil disimpan, lakukan redirect atau aksi lain sesuai kebutuhan
    }
}
<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Page;
use App\Models\Section;

class CmsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // =========================================================================
        // LAYOUT 1: The Standard Clean (Default Variants)
        // =========================================================================
        $page1 = Page::create([
            'title' => 'Preview Layout 1 (Clean Default)',
            'slug' => 'preview-layout-1',
            'status' => 'published',
            'is_published' => true,
        ]);

        Section::create([
            'page_id' => $page1->id,
            'type' => 'hero',
            'variant' => 'default',
            'order' => 1,
            'content' => [[
                'title' => 'Portal Layanan Publik Terpadu',
                'subtitle' => 'Hero Default: Desain bersih dengan animasi yang dinamis.',
                'buttonText' => 'Jelajahi Layanan',
                'buttonUrl' => '#',
            ]],
        ]);

        Section::create([
            'page_id' => $page1->id,
            'type' => 'feature',
            'variant' => 'default',
            'order' => 2,
            'content' => [[
                'heading' => 'Kenapa Memilih Kami?',
                'subheading' => 'KEUNGGULAN',
                'buttonText' => 'Lihat Semua',
                'buttonUrl' => '#',
                'features' => [
                    ['title' => 'Aman', 'description' => 'Data Anda dilindungi oleh sistem standar industri.'],
                    ['title' => 'Cepat', 'description' => 'Akses informasi secara real-time tanpa hambatan.'],
                    ['title' => 'Responsif', 'description' => 'Layanan bantuan siap menjawab pertanyaan Anda.'],
                ]
            ]],
        ]);

        Section::create([
            'page_id' => $page1->id,
            'type' => 'content',
            'variant' => 'default',
            'order' => 3,
            'content' => [[
                'heading' => 'Berita Utama Hari Ini',
                'subheading' => 'PENGUMUMAN',
                'author' => 'Tim Redaksi',
                'date' => '28 Oktober 2026',
                'bodyText' => '<h2>Transformasi Digital</h2><p>Kami terus berkomitmen untuk memberikan pelayanan terbaik melalui inovasi dan teknologi yang memudahkan masyarakat.</p>'
            ]],
        ]);


        // =========================================================================
        // LAYOUT 2: The Modern Dark (Variant A)
        // =========================================================================
        $page2 = Page::create([
            'title' => 'Preview Layout 2 (Modern Dark)',
            'slug' => 'preview-layout-2',
            'status' => 'published',
            'is_published' => true,
        ]);

        Section::create([
            'page_id' => $page2->id,
            'type' => 'hero',
            'variant' => 'a',
            'order' => 1,
            'content' => [[
                'title' => 'Era Baru Transportasi',
                'subtitle' => 'Hero Header A: Elegan dengan mode gelap dan gradient.',
                'topText' => 'INOVASI 2026',
                'topLink' => '#',
                'buttonText' => 'Mulai Jelajah',
                'buttonUrl' => '#',
                'secondaryButtonText' => 'Pelajari',
                'secondaryButtonUrl' => '#',
                'image' => 'dummy1.jpg'
            ]],
        ]);

        Section::create([
            'page_id' => $page2->id,
            'type' => 'feature',
            'variant' => 'a',
            'order' => 2,
            'content' => [[
                'heading' => 'Sistem Terintegrasi',
                'subheading' => 'BAGAIMANA INI BEKERJA',
                'description' => 'Alternating layout untuk menjelaskan alur secara berurutan.',
                'features' => [
                    [
                        'title' => '1. Perencanaan',
                        'description' => 'Rencanakan perjalanan Anda dengan rute optimal.',
                        'image' => 'dummy2.jpg',
                    ],
                    [
                        'title' => '2. Pemantauan',
                        'description' => 'Pantau armada dan jadwal secara aktual.',
                        'image' => 'dummy3.jpg',
                    ],
                ]
            ]],
        ]);

        Section::create([
            'page_id' => $page2->id,
            'type' => 'content',
            'variant' => 'a',
            'order' => 3,
            'content' => [[
                'heading' => 'Galeri Infrastruktur',
                'subheading' => 'FASILITAS',
                'features' => [
                    ['title' => 'Terminal A', 'description' => 'Fasilitas baru', 'image' => 'dummy4.jpg'],
                    ['title' => 'Pusat Kendali', 'description' => 'Monitoring 24/7', 'image' => 'dummy5.jpg'],
                    ['title' => 'Halte Smart', 'description' => 'Koneksi WiFi Gratis', 'image' => 'dummy6.jpg'],
                ]
            ]],
        ]);


        // =========================================================================
        // LAYOUT 3: The Data Dashboard (Variant B)
        // =========================================================================
        $page3 = Page::create([
            'title' => 'Preview Layout 3 (Dashboard Bento)',
            'slug' => 'preview-layout-3',
            'status' => 'published',
            'is_published' => true,
        ]);

        Section::create([
            'page_id' => $page3->id,
            'type' => 'hero',
            'variant' => 'b',
            'order' => 1,
            'content' => [
                [
                    'title' => 'Sistem Analitik Cerdas',
                    'subtitle' => 'OVERVIEW',
                    'description' => 'Slider yang menonjolkan fitur dengan efek transisi halus.',
                    'buttonText' => 'Lihat Data',
                    'buttonUrl' => '#',
                    'image' => 'dummy7.jpg'
                ],
                [
                    'title' => 'Laporan Akurat',
                    'subtitle' => 'STATISTIK',
                    'description' => 'Dapatkan wawasan mendalam dari laporan terkini kami.',
                    'buttonText' => 'Unduh Laporan',
                    'buttonUrl' => '#',
                    'image' => 'dummy8.jpg'
                ]
            ],
        ]);

        Section::create([
            'page_id' => $page3->id,
            'type' => 'feature',
            'variant' => 'b',
            'order' => 2,
            'content' => [[
                'heading' => 'Pusat Komando',
                'subheading' => 'FITUR UTAMA',
                'description' => 'Bento Grid untuk menampilkan kumpulan metrik dan fitur secara asimetris.',
                'features' => [
                    ['title' => 'Live Map', 'description' => 'Peta interaktif', 'image' => 'dummy9.jpg'],
                    ['title' => 'Alerts', 'description' => 'Notif darurat', 'image' => ''],
                    ['title' => 'Pengguna', 'description' => '1.2M Aktif', 'image' => ''],
                    ['title' => 'Integrasi API', 'description' => 'Terhubung ke 5 instansi', 'image' => 'dummy10.jpg'],
                    ['title' => 'Server Status', 'description' => 'Uptime 99.9%', 'image' => ''],
                ]
            ]],
        ]);

        Section::create([
            'page_id' => $page3->id,
            'type' => 'content',
            'variant' => 'b',
            'order' => 3,
            'content' => [[
                'heading' => 'Panduan Penggunaan Dashboard',
                'subheading' => 'DOKUMENTASI',
                'image' => 'dummy11.jpg',
                'bodyText' => '<p>Gunakan menu di sidebar untuk menavigasi bagian-bagian penting dari laporan tahunan ini. Analitik disajikan secara terperinci untuk transparansi publik.</p>',
                'sidebarTitle' => 'Menu Terkait',
                'sidebarItems' => [
                    ['title' => 'Dokumen PDF', 'description' => 'Unduh rangkuman PDF'],
                    ['title' => 'Dataset Excel', 'description' => 'Data mentah untuk diolah'],
                ]
            ]],
        ]);


        // =========================================================================
        // LAYOUT 4: The Impactful Landing (Variant C)
        // =========================================================================
        $page4 = Page::create([
            'title' => 'Preview Layout 4 (Impactful)',
            'slug' => 'preview-layout-4',
            'status' => 'published',
            'is_published' => true,
        ]);

        Section::create([
            'page_id' => $page4->id,
            'type' => 'hero',
            'variant' => 'c',
            'order' => 1,
            'content' => [[
                'title' => 'Solusi Cerdas Untuk Kota Cerdas',
                'subtitle' => 'MENGHUBUNGKAN MASYARAKAT',
                'primaryButtonText' => 'Bergabung',
                'primaryButtonUrl' => '#',
                'secondaryButtonText' => 'Hubungi Kami',
                'secondaryButtonUrl' => '#',
                'backgroundImage' => 'dummy12.jpg'
            ]],
        ]);

        Section::create([
            'page_id' => $page4->id,
            'type' => 'feature',
            'variant' => 'c',
            'order' => 2,
            'content' => [[
                'heading' => 'Pilar Utama',
                'subheading' => 'NILAI KAMI',
                'description' => 'Hover cards interaktif untuk menyorot prinsip-prinsip layanan.',
                'features' => [
                    ['title' => 'Transparansi', 'description' => 'Keterbukaan informasi publik yang jelas.', 'buttonText' => 'Baca', 'buttonUrl' => '#'],
                    ['title' => 'Inovasi', 'description' => 'Pemanfaatan teknologi terbaru untuk efisiensi.', 'buttonText' => 'Baca', 'buttonUrl' => '#'],
                    ['title' => 'Kolaborasi', 'description' => 'Kerjasama antar lembaga untuk sinergi.', 'buttonText' => 'Baca', 'buttonUrl' => '#'],
                ]
            ]],
        ]);

        Section::create([
            'page_id' => $page4->id,
            'type' => 'content',
            'variant' => 'c',
            'order' => 3,
            'content' => [[
                'heading' => 'Siap Untuk Melangkah Maju?',
                'subheading' => 'AKSI SEKARANG',
                'description' => 'Layout CTA Full-width image di akhir halaman yang memukau.',
                'image' => 'dummy13.jpg',
                'buttonText' => 'Hubungi Layanan Pengaduan',
                'buttonUrl' => '#'
            ]],
        ]);
    }
}

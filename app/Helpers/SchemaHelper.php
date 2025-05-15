<?php

use App\Models\Berita;

function generateBeritaSchema(Berita $berita): array
{
    return [
        "@context" => "https://schema.org",
        "@type" => "NewsArticle",
        "headline" => $berita->title,
        "description" => $berita->excerpt,
        "image" => [asset($berita->thumbnail)],
        "datePublished" => optional($berita->published_at)->toIso8601String(),
        "dateModified" => optional($berita->updated_at)->toIso8601String(),
        "author" => [
            "@type" => "Person",
            "name" => "Admin"
        ],
        "publisher" => [
            "@type" => "Organization",
            "name" => "Dinas Perhubungan Kota Tangerang Selatan",
            "logo" => [
                "@type" => "ImageObject",
                "url" => asset('images/Logo.png')
            ]
        ],
        "mainEntityOfPage" => [
            "@type" => "WebPage",
            "@id" => url('/berita/' . $berita->slug)
        ]

    ];
}

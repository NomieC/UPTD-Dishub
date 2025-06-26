<x-filament::widget>
    <x-filament::card>
        {{ $this->form }}

        <div class="mt-6 space-y-4">
            @if ($usingFallback)
                <div class="text-sm text-gray-500 mb-2">
                    No article has been viewed from {{ $start->format('M d, Y') }} to {{ $end->format('M d, Y') }}.
                    Showing the most viewed of all time instead.
                </div>
            @endif
            @forelse ($beritas as $berita)
                <div class="pb-3">
                    <h3 class="text-lg font-semibold text-primary-600">
                        <a class="block truncate max-w-full" href="{{ route('filament.admin.resources.beritas.edit', $berita) }}" target="_blank">
                            {{ $berita->title }}
                        </a>
                    </h3>
                    <p class="text-sm text-gray-600">
                        New Views: <strong>{{ $berita->views_in_range }}</strong> ·
                        Total Views: <strong>{{ $berita->total_views }}</strong> ·
                        Published: {{ $berita->created_at->format('M d, Y') }}
                    </p>
                </div>
            @empty
                <p class="text-sm text-gray-500">No articles found in this date range.</p>
            @endforelse
        </div>
    </x-filament::card>
</x-filament::widget>

@php use Illuminate\Support\Str; @endphp

<x-filament::page>
    <div class="space-y-10">
        {{-- Header Action --}}
        <div class="flex justify-end">
            <x-filament::button
                tag="a"
                href="{{ \App\Filament\Resources\MediaLibraryItemResource::getUrl('create') }}"
                icon="heroicon-o-plus"
            >
                Add New Media
            </x-filament::button>
        </div>

        {{-- Grouped by Type --}}
        @foreach ($this->getGroupedPaginatedRecords() as $type => $items)
            <div class="space-y-4">
                <h2 class="text-lg font-semibold text-gray-800 dark:text-gray-200">
                    {{ Str::headline($type) }}
                </h2>

                <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                    @foreach ($items as $item)
                        <a
                            href="{{ route('filament.admin.resources.media-library-items.edit', ['record' => $item->id]) }}"
                            class="block bg-white dark:bg-gray-900 rounded-2xl shadow-sm ring-1 ring-gray-200 dark:ring-white/10 transition hover:shadow-md hover:ring-primary-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                        >
                            <div class="relative aspect-video overflow-hidden rounded-t-2xl bg-gray-100 dark:bg-gray-800">
                                @if (Str::startsWith($item->media->type, 'image/'))
                                    <img
                                        src="{{ $item->media->url }}"
                                        alt="{{ $item->title }}"
                                        class="w-full h-full object-cover transition duration-300 hover:scale-105"
                                    />
                                @elseif ($item->media->type === 'application/pdf')
                                    <div
                                        id="pdf-container-{{ $item->id }}"
                                        data-media-id="{{ $item->id }}"
                                        data-media-url="{{ $item->media->url }}"
                                        class="flex items-start justify-center w-full h-full"
                                    >
                                        <canvas class="max-w-full max-h-full object-contain block"></canvas>
                                    </div>
                                @else
                                    <div class="flex items-center justify-center w-full h-full text-sm text-gray-500">
                                        {{ $item->media->type }}
                                    </div>
                                @endif
                            </div>

                            <div class="p-4 space-y-1">
                                <h3 class="text-sm font-medium text-gray-900 dark:text-white truncate">
                                    {{ $item->title }}
                                </h3>

                                <span class="inline-flex items-center rounded-full bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200 px-2 py-0.5 text-xs font-medium">
                                    {{ ucfirst($item->type) }}
                                </span>

                                <p class="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mt-1">
                                    {{ $item->description }}
                                </p>
                            </div>
                        </a>
                    @endforeach
                </div>

                {{-- Pagination --}}
                <div>
                    {{ $items->appends(request()->except($items->getPageName()))->links() }}
                </div>
            </div>
        @endforeach
    </div>
</x-filament::page>

@push('scripts')
    <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
    <script>
        document.addEventListener('DOMContentLoaded', () => {
            const containers = document.querySelectorAll('[data-media-id]');

            containers.forEach(container => {
                const url = container.dataset.mediaUrl;
                const canvas = container.querySelector('canvas');
                if (!url || !canvas) return;

                const ctx = canvas.getContext('2d');

                pdfjsLib.getDocument(url).promise.then(pdf => pdf.getPage(1)).then(page => {
                    const containerWidth = container.clientWidth || 300;
                    const unscaledViewport = page.getViewport({ scale: 1 });
                    const scale = containerWidth / unscaledViewport.width;
                    const viewport = page.getViewport({ scale });

                    canvas.width = viewport.width;
                    canvas.height = viewport.height;

                    page.render({
                        canvasContext: ctx,
                        viewport: viewport
                    });
                }).catch(err => {
                    console.error('PDF preview error:', err);
                    container.innerHTML = `<div class="text-sm text-gray-600 dark:text-gray-300">PDF preview failed</div>`;
                });
            });
        });
    </script>
@endpush

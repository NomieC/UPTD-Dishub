<x-dynamic-component
    :component="$getFieldWrapperView()"
    :field="$field"
>
    <div
    x-data="{
        url: $wire.entangle('{{ $getStatePath('video_url') }}'),
        videoId: null,
        updateVideoId() {
            this.videoId = null;

            if (!this.url) return;

            const patterns = [
                /(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,
                /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
                /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/
            ];

            for (const pattern of patterns) {
                const match = this.url.match(pattern);
                if (match) {
                    this.videoId = match[1];
                    break;
                }
            }
        }
    }"
    x-init="updateVideoId()"
    x-effect="updateVideoId()"
    class="w-full"
    >
    <template x-if="videoId">
        <div class="w-full aspect-video mt-2">
            <iframe
                class="w-full h-[100%] rounded-lg"
                :src="`https://www.youtube.com/embed/${videoId}`"
                frameborder="0"
                allowfullscreen
            ></iframe>
        </div>
    </template>

    <template x-if="!videoId">
        <p class="text-sm text-gray-500 mt-2">
            Enter a valid YouTube URL above to preview the video.
        </p>
    </template>
    </div>
</x-dynamic-component>
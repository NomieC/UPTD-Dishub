<x-dynamic-component
    :component="$getFieldWrapperView()"
    :field="$field">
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
        class="w-full">
        <template x-if="videoId">
            <div class="relative w-full" style="padding-bottom: 56.25%; height: 0;">
                <iframe
                    :src="`https://www.youtube.com/embed/${videoId}`"
                    class="absolute top-0 left-0 w-full h-full rounded-lg"
                    allowfullscreen
                    frameborder="0"></iframe>
            </div>
        </template>

        <template x-if="!videoId">
            <p class="text-sm text-gray-500 mt-2">
                Enter a valid YouTube URL above to preview the video.
            </p>
        </template>
    </div>
</x-dynamic-component>
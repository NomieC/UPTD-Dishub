<?php

namespace App\Http\Controllers\Api;

use Throwable;
use App\Models\Berita;
use App\Models\BeritaSlug;
use Illuminate\Http\Request;
use App\Models\ArticleAccessLog;
use Illuminate\Support\Facades\Log;
use App\Http\Controllers\Controller;
use App\Http\Resources\BeritaResource;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class BeritaController extends Controller
{

    private function resolveExcludedArticleId(Request $request): ?int
    {
        if ($request->filled('exceptId')) {
            return (int) $request->query('exceptId');
        }

        if ($request->filled('exceptSlug')) {
            $slug = BeritaSlug::where('slug', $request->query('exceptSlug'))
                ->where('is_current', true)
                ->first();

            return $slug?->berita_id;
        }

        return null;
    }

    public function recent(Request $request)
    {
        $berita = Berita::published()
            ->with(['currentVersion', 'currentSlug'])
            ->when($request->filled('except_id'), fn($query) => $query->where('id', '!=', $request->except_id))
            ->latest('published_at')
            ->take(10)
            ->get();

        return response()->json([
            'message' => 'Recent articles fetched successfully.',
            'data' => BeritaResource::collection($berita),
        ]);
    }

    public function featured(Request $request)
    {
        $berita = Berita::published()
            ->with(['currentVersion', 'currentSlug'])
            ->where('is_featured', true)
            ->when($request->filled('except_id'), fn($query) => $query->where('id', '!=', $request->except_id))
            ->latest('published_at')
            ->take(10)
            ->get();

        return response()->json([
            'message' => 'Featured articles fetched successfully.',
            'data' => BeritaResource::collection($berita),
        ]);
    }



    public function track(Request $request, $slug)
    {
        try {
            // Resolve slug
            $slugRecord = BeritaSlug::where('slug', $slug)->firstOrFail();

            if (!$slugRecord->is_current) {
                return response()->json([
                    'message' => 'Slug is outdated or invalid.'
                ], 404);
            }

            $berita = $slugRecord->berita;

            if (!$berita) {
                Log::error('Berita relation not found for slug: ' . $slug);
                return response()->json([
                    'message' => 'Article not found.'
                ], 404);
            }

            $ip = $request->ip();
            $userAgent = substr($request->userAgent() ?? '', 0, 1024);
            $referer = $request->headers->get('referer');

            // Check recent view (30 mins cooldown)
            $recentView = ArticleAccessLog::where('berita_id', $berita->id)
                ->where('ip_address', $ip)
                ->where('user_agent', $userAgent)
                ->where('accessed_at', '>=', now()->subMinutes(30))
                ->exists();


            if (!$recentView) {
                $berita->recordView($request);
            }

            return response()->json([
                'message' => 'View tracked successfully.'
            ], 200);
        } catch (ModelNotFoundException $e) {
            return response()->json([
                'message' => 'Slug not found.'
            ], 404);
        } catch (Throwable $e) {
            Log::error('Failed to track article view: ' . $e->getMessage());
            return response()->json([
                'message' => 'Internal server error.'
            ], 500);
        }
    }

    public function related($id)
    {
        try {
            $article = Berita::with('relatedArticles.currentVersion', 'relatedArticles.currentSlug')->findOrFail($id);

            return response()->json([
                'message' => 'Related articles fetched successfully.',
                'data' => BeritaResource::collection($article->relatedArticles),
            ], 200);
        } catch (ModelNotFoundException) {
            return response()->json([
                'message' => 'Article not found.'
            ], 404);
        } catch (Throwable $e) {
            Log::error('Error fetching related articles: ' . $e->getMessage());
            return response()->json([
                'message' => 'Internal server error.'
            ], 500);
        }
    }
}

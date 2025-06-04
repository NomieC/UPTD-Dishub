<?php

namespace App\Services;

use App\Models\ArticleVersion;
use Illuminate\Support\Facades\Log;
use Prism\Prism\Prism;
use Prism\Prism\Enums\Provider;

use Throwable;

class BeritaSeoGeneratorService
{
    /**
     * Generates SEO data from provided title and plain text content.
     * This method is suitable for "live" generation before a model is saved.
     *
     * @param string $title The title of the article.
     * @param string $plainTextContent The plain text content of the article.
     * @return array|null An array of SEO data or null on failure.
     */
    public function generateSeoSuggestionsFromText(string $title, string $plainTextContent): ?array
    {
        if (empty($title) || empty($plainTextContent)) {
            Log::warning("generateSeoSuggestionsFromText: Title or content is empty. Skipping SEO generation.");
            return null;
        }

        $systemMessageContent = "You are an expert SEO analyst. Your primary task is to generate SEO metadata for the provided article content. You MUST output your response *only* as a single, valid JSON object. Do not include any text, explanations, or markdown formatting like ```json ``` before or after the JSON object. The JSON object must strictly adhere to the following structure: {\"seo_title\": \"string (concise, under 60 characters)\", \"meta_description\": \"string (engaging, under 160 characters)\", \"focus_keywords\": [\"string\", \"string\", ... (3-5 relevant keywords/keyphrases, these can be in Indonesian or English as appropriate for keywords)], \"og_title\": \"string (OpenGraph title, can be similar to seo_title)\", \"og_description\": \"string (OpenGraph description, can be similar to meta_description)\"}. **Crucially, all textual string values for 'seo_title', 'meta_description', 'og_title', and 'og_description' MUST be in Bahasa Indonesia.** Ensure all string values within the JSON are properly escaped if they contain special characters like quotes.";

        $userPromptContent = $this->buildUserPromptFragment($title, $plainTextContent);

        Log::info("Attempting live SEO suggestion generation for Title: '{$title}'");
        Log::debug("System Prompt (live): " . $systemMessageContent);
        Log::debug("User Prompt (live): " . $userPromptContent);

        try {
            $response = Prism::text()
                ->using(Provider::Gemini, 'gemini-1.5-flash')
                ->withSystemPrompt($systemMessageContent)
                ->withPrompt($userPromptContent)
                ->usingTemperature(0.2)
                ->asText();

            if (!$response || empty($response->text)) {
                Log::error('LLM API request (live) via prism-php failed or returned empty text response.', [
                    'title' => $title,
                    'response_finish_reason' => $response && isset($response->finishReason) ? ($response->finishReason->value ?? 'N/A') : 'No response object or finishReason',
                ]);
                return null;
            }

            $rawResponseText = $response->text;
            Log::info("Raw LLM response (live) for Title '{$title}': " . $rawResponseText);

            $jsonText = $this->extractJsonFromString($rawResponseText);

            if (!$jsonText) {
                Log::error('Could not extract valid JSON from LLM response (live) via prism-php.', [
                    'raw_response' => $rawResponseText,
                    'title' => $title
                ]);
                return null;
            }

            $seoData = json_decode($jsonText, true);

            if (json_last_error() !== JSON_ERROR_NONE) {
                Log::error('Failed to parse JSON from LLM response (live). JSON Error: ' . json_last_error_msg(), [
                    'json_text_extracted' => $jsonText,
                    'title' => $title
                ]);
                return null;
            }
            if (!is_array($seoData)) { /* ... log error ... */
                return null;
            }

            $requiredKeys = ['seo_title', 'meta_description', 'focus_keywords', 'og_title', 'og_description'];
            foreach ($requiredKeys as $key) {
                if (!isset($seoData[$key])) {
                    Log::error("LLM JSON response (live) missing required key: '{$key}'.", ['parsed_json' => $seoData]);
                    return null;
                }
            }

            Log::info("Successfully parsed live SEO suggestions for Title: '{$title}'");
            // Return the raw suggestions; saving will be handled by the calling context (e.g., Filament Resource)
            return [
                'title' => $seoData['seo_title'], // This will be used for seo.title
                'description' => $seoData['meta_description'], // for seo.description
                'keywords_string' => is_array($seoData['focus_keywords']) ? implode(', ', $seoData['focus_keywords']) : $seoData['focus_keywords'], // for manual use or seo.keywords if you have it
                'og_title' => $seoData['og_title'], // for seo.og_title
                'og_description' => $seoData['og_description'], // for seo.og_description
            ];
        } catch (Throwable $e) {
            Log::error('Exception during live SEO suggestion generation for Title: ' . $title . '. Message: ' . $e->getMessage(), [
                'exception_class' => get_class($e),
                'trace_snippet' => substr($e->getTraceAsString(), 0, 1000)
            ]);
            return null;
        }
    }


    /**
     * Generates SEO data for a given Berita article using an LLM via prism-php.
     *
     * @param ArticleVersion $berita
     * @return array|null An array of SEO data [title, description, keywords, og_title, og_description] or null on failure.
     */
    // Method below is for saved Berita instances, typically called by the Job

    public function generateSeoForArticle(ArticleVersion $berita): ?array
    {
        if (!method_exists($berita, 'getContentForSeo')) {
            Log::error("Berita model (ID: {$berita->id}) is missing getContentForSeo().");
            return null;
        }
        $plainTextContent = $berita->getContentForSeo();
        return $this->generateSeoSuggestionsFromText($berita->title, $plainTextContent);
    }



    /**
     * Builds the user-specific part of the prompt.
     * The system prompt is handled by withSystemPrompt.
     *
     * @param string $beritaTitle
     * @param string $beritaContentForPrompt
     * @return string
     */
    private function buildUserPromptFragment(string $beritaTitle, string $beritaContentForPrompt): string
    {
        return <<<PROMPT
Here is the article information:
Article Title: "{$beritaTitle}"

Article Content (excerpt):
"{$beritaContentForPrompt}"

Please generate the SEO elements based on the instructions provided in the system prompt. Ensure the output is *only* the specified JSON object.
PROMPT;
    }



    /**
     * Extracts a JSON string from a larger text block if the LLM includes extra text.
     *
     * @param string $text
     * @return string|null
     */
    private function extractJsonFromString(string $text): ?string
    {
        $firstBrace = strpos($text, '{');
        $lastBrace = strrpos($text, '}');

        if ($firstBrace !== false && $lastBrace !== false && $lastBrace > $firstBrace) {
            $potentialJson = substr($text, $firstBrace, $lastBrace - $firstBrace + 1);
            json_decode($potentialJson);
            if (json_last_error() === JSON_ERROR_NONE) {
                return $potentialJson;
            }
        }

        $trimmedText = trim($text);
        if (str_starts_with($trimmedText, '{') && str_ends_with($trimmedText, '}')) {
            json_decode($trimmedText);
            if (json_last_error() === JSON_ERROR_NONE) {
                if (
                    json_encode(json_decode($trimmedText, true), JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) === $trimmedText ||
                    json_encode(json_decode($trimmedText, true)) === $trimmedText
                ) {
                    return $trimmedText;
                }
            }
        }
        Log::warning("Could not reliably extract a clean JSON object from string: " . $text);
        return null;
    }

    /**
     * Helper method to generate SEO and update the Berita model.
     * This is the primary method to be called by jobs or actions.
     *
     * @param ArticleVersion $berita
     * @return bool True on success, false on failure.
     */
    public function updateArticleSeoHelper(ArticleVersion $berita): bool
    {
        Log::info("Updating SEO Helper started for Berita ID: {$berita->id}.");
        $generatedSeoData = $this->generateSeoForArticle($berita);

        if ($generatedSeoData) {
            $seoUpdateData = [
                'title' => $generatedSeoData['title'],
                'description' => $generatedSeoData['description'],
                'og_title' => $generatedSeoData['og_title'],
                'og_description' => $generatedSeoData['og_description'],
            ];

            if (!empty($generatedSeoData['keywords'])) {
                Log::info("Generated keywords for Berita ID {$berita->id}: " . $generatedSeoData['keywords'] . ". These are not stored by default in laravel-seo meta tags.");
            }

            try {
                $berita->seo()->updateOrCreate([], $seoUpdateData);
                Log::info("SEO data successfully updated in database for Berita ID: {$berita->id}");
                return true;
            } catch (Throwable $e) {
                Log::error("Failed to save SEO data to database for Berita ID: {$berita->id}. Message: " . $e->getMessage(), [
                    'exception_class' => get_class($e),
                ]);
                return false;
            }
        }
        Log::error("Failed to generate SEO data (generateSeoForArticle returned null) for Berita ID: {$berita->id} in updateArticleSeoHelper.");
        return false;
    }
}

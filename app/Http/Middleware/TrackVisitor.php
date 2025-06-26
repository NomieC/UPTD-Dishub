<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Jenssegers\Agent\Agent;
use Symfony\Component\HttpFoundation\Response;
use App\Models\Visit;
use App\Models\SecurityLog;
use Illuminate\Support\Facades\Log; // Keep for security logging
use Illuminate\Support\Facades\Session; // Import Session facade
use Carbon\Carbon; // Import Carbon for easy date/time manipulation

class TrackVisitor
{
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        try {
            if ($request->isMethod('get')) {
                $userAgent = $request->header('User-Agent');
                $agent = new Agent();
                $agent->setUserAgent($userAgent);

                if (!$this->isBot($agent, $userAgent)) {
                    // --- Refined Visit Logging ---
                    $visitSessionKey = 'last_visit_logged_at';
                    $visitSessionTTL = 30; // Log a new "visit" if last one was more than 30 minutes ago

                    $lastLoggedVisitTime = Session::get($visitSessionKey);

                    // Check if we should log this visit for analytics
                    // (Log if no previous time, or if TTL has expired)
                    if (!$lastLoggedVisitTime || Carbon::parse($lastLoggedVisitTime)->addMinutes($visitSessionTTL)->isPast()) {
                        $location = geoip()->getLocation($request->ip());

                        Visit::create([
                            'ip_address' => $this->anonymizeIp($request->ip()),
                            'url' => $request->fullUrl(),
                            'referrer' => $request->header('referer'),
                            'user_agent' => $userAgent,
                            'device' => $this->getDevice($agent),
                            'location' => $location ? $location->city . ', ' . $location->country . ' ' . $location->postal_code : null,
                        ]);
                        Session::put($visitSessionKey, now()); // Update the session with current time
                    }
                    // --- End of Refined Visit Logging ---

                    // --- Security Logging (keep as is for now, will be addressed in Phase 2) ---
                    $isSuspicious = $this->detectSuspiciousActivity($request);
                    SecurityLog::create([
                        'ip_address' => $request->ip(),
                        'url' => $request->fullUrl(),
                        'user_agent' => $userAgent,
                        'method' => $request->method(),
                        'is_suspicious' => $isSuspicious,
                        'notes' => $isSuspicious ? 'Potential suspicious activity detected' : null,
                    ]);
                    // --- End of Security Logging ---
                }
            }
        } catch (\Exception $e) {
            Log::error('Error in visitor tracking: ' . $e->getMessage(), [
                'exception' => $e,
                'url' => $request->fullUrl(),
            ]);
        }

        return $response;
    }

    // ... [your existing private methods: getDevice, anonymizeIp, isBot, detectSuspiciousActivity] ...
    // Ensure these methods are still present and correct.
    private function getDevice(Agent $agent): string
    {
        if ($agent->isPhone()) {
            return 'phone';
        } elseif ($agent->isTablet()) {
            return 'tablet';
        } elseif ($agent->isDesktop()) {
            return 'desktop';
        } else {
            return 'other';
        }
    }

    private function anonymizeIp(?string $ip): string
    {
        if (empty($ip)) {
            return '';
        }
        if (strpos($ip, ':') !== false) {
            $ipv6Parts = explode(':', $ip);
            $preserved = array_slice($ipv6Parts, 0, 4);
            $anonymizedParts = array_pad($preserved, 8, '0000');
            return implode(':', $anonymizedParts);
        } else {
            return preg_replace('/\.\d+$/', '.0', $ip);
        }
    }

    private function isBot(Agent $agent, ?string $userAgent): bool
    {
        if ($agent->isRobot()) {
            return true;
        }
        if (empty($userAgent)) {
            return false;
        }
        $botKeywords = [
            'bot',
            'crawler',
            'spider',
            'slurp',
            'search',
            'archive',
            'monitoring',
            'http',
            'facebookexternalhit',
            'netcraft',
            'crawl',
            'ahrefsbot',
            'semrushbot',
            'googlebot',
            'bingbot',
            'yandexbot',
            'duckduckbot'
        ];
        $userAgentLower = strtolower($userAgent);
        foreach ($botKeywords as $keyword) {
            if (strpos($userAgentLower, $keyword) !== false) {
                return true;
            }
        }
        return false;
    }

    private function detectSuspiciousActivity(Request $request): bool
    {
        $inputStrings = [$request->getQueryString(), $request->getPathInfo()];
        $sqlPatterns = [
            'UNION\s+SELECT',
            'DROP\s+TABLE',
            'OR\s+1=1',
            '\-\-',
            ';--',
            ';\s*(\w|\s)*\s*--',
            'SLEEP\(',
            'BENCHMARK\(',
            'LOAD_FILE\(',
            'OUTFILE',
            'information_schema'
        ];
        foreach ($inputStrings as $input) {
            if (empty($input)) continue;
            foreach ($sqlPatterns as $pattern) {
                if (preg_match('/' . $pattern . '/i', $input)) {
                    return true;
                }
            }
        }
        $suspiciousParams = ['eval\(', 'exec\(', 'system\(', 'passthru\(', 'shell_exec\(', 'base64_decode\(', 'phpinfo\('];
        $allRequestData = $request->all();
        foreach ($allRequestData as $key => $value) {
            if (!is_string($value)) continue;
            foreach ($suspiciousParams as $paramPattern) {
                if (preg_match('/' . $paramPattern . '/i', $value)) {
                    return true;
                }
            }
        }
        return false;
    }
}

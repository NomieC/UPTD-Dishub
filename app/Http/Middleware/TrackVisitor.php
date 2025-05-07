<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Jenssegers\Agent\Agent;
use Symfony\Component\HttpFoundation\Response;
use App\Models\Visit;
use App\Models\SecurityLog;
use Illuminate\Support\Facades\Log;

class TrackVisitor
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        try {
            // Only track GET requests
            if ($request->isMethod('get')) {
                $userAgent = $request->header('User-Agent');
                $agent = new Agent();
                $agent->setUserAgent($userAgent);

                // Skip bots, crawlers, and automated traffic
                if (!$this->isBot($agent, $userAgent)) {
                    // For analytics - store anonymized IP
                    Visit::create([
                        'ip_address' => $this->anonymizeIp($request->ip()),
                        'url' => $request->fullUrl(),
                        'referrer' => $request->header('referer'),
                        'user_agent' => $userAgent,
                        'device' => $this->getDevice($agent),
                    ]);

                    // For security - log full IP with automatic purging
                    SecurityLog::create([
                        'ip_address' => $request->ip(),
                        'url' => $request->fullUrl(),
                        'user_agent' => $userAgent,
                        'method' => $request->method(),
                        'is_suspicious' => $this->detectSuspiciousActivity($request),
                        'notes' => $this->detectSuspiciousActivity($request) ? 'Potential suspicious activity detected' : null,
                    ]);
                }
            }
        } catch (\Exception $e) {
            // Log error but don't interrupt the user's request
            Log::error('Error in visitor tracking: ' . $e->getMessage(), [
                'exception' => $e,
                'url' => $request->fullUrl(),
            ]);
        }

        return $response;
    }



    private function getDevice(Agent $agent)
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

    private function anonymizeIp($ip)
    {
        if (empty($ip)) {
            return '';
        }

        // Check if it's IPv6
        if (strpos($ip, ':') !== false) {
            // Keep first 4 blocks for IPv6, zero out the rest
            $ipv6Parts = explode(':', $ip);
            $preserved = array_slice($ipv6Parts, 0, 4);
            $anonymized = array_merge($preserved, array_fill(0, 8 - count($preserved), '0000'));
            return implode(':', $anonymized);
        } else {
            // Keep first 3 octets for IPv4, zero out the last octet
            return preg_replace('/\.\d+$/', '.0', $ip);
        }
    }

    private function isBot(Agent $agent, $userAgent)
    {
        // Use the Agent package's robot detection
        if ($agent->isRobot()) {
            return true;
        }

        // Additional check for common bot keywords
        $botKeywords = [
            'bot',
            'crawler',
            'spider',
            'slurp',
            'search',
            'archive',
            'monitoring',
            'analytics',
            'http',
            'facebook',
            'netcraft',
            'crawl'
        ];

        $userAgentLower = strtolower($userAgent);

        foreach ($botKeywords as $keyword) {
            if (strpos($userAgentLower, $keyword) !== false) {
                return true;
            }
        }

        return false;
    }

    private function detectSuspiciousActivity(Request $request)
    {
        // Example checks - customize based on your security needs
        $suspicious = false;

        // Check for SQL injection attempts
        $sqlPatterns = ['SELECT ', 'UNION ', 'DROP ', 'OR 1=1', '--', ';--', ';'];
        foreach ($sqlPatterns as $pattern) {
            if (strpos(strtoupper($request->fullUrl()), $pattern) !== false) {
                $suspicious = true;
                break;
            }
        }

        // Check for suspicious query parameters
        $suspiciousParams = ['eval', 'exec', 'system', 'passthru', 'shell'];
        foreach ($suspiciousParams as $param) {
            if ($request->has($param)) {
                $suspicious = true;
                break;
            }
        }

        // Check for unusual or excessive request patterns (would need rate limiting implementation)

        return $suspicious;
    }
}

<?php

declare(strict_types=1);

namespace Flint\Core;

use Flint\{Client, Download, EventStream, FlintException, FlintObject, Http, Model, Page, Response};

/** @internal */
final class Engine
{
    use PrivateData;

    public const USER_AGENT = 'flint-php/' . Client::SDK_VERSION;

    public ?\Closure $apiKey;
    public ?\Closure $credential = null;
    public ?\Closure $signal = null;
    public array $headers = [];
    private int $retries = 2;
    private ?int $timeout = null;
    private ?int $deadline = null;

    public function __construct(
        public readonly string $baseUrl,
        public readonly string $issuer,
        public readonly \Closure $transport,
        public readonly ?object $cache,
    ) {}

    public function limits(?int $maxRetries, ?int $timeoutMs, ?int $deadlineMs): void
    {
        if (min($maxRetries ?? 0, $timeoutMs ?? 0, $deadlineMs ?? 0) < 0 || max($maxRetries ?? 0, $timeoutMs ?? 0) > 2_147_483_647
            || $deadlineMs > 3_600_000) {
            FlintException::invalid('Use nonnegative limits and a deadline of at most one hour.');
        }
        $this->retries = $maxRetries ?? $this->retries;
        $this->timeout = $timeoutMs ?? $this->timeout;
        $this->deadline = $deadlineMs ?? $this->deadline;
    }

    public function call(string $route, array $ids, #[\SensitiveParameter] ?array $params, ?string $key): object|string
    {
        $op = Routes::ALL[$route];
        [$method, $path] = explode(' ', $route, 2);
        $path = preg_replace_callback('/\{\w+\}/', static function () use (&$ids) {
            $id = array_shift($ids);
            if (trim($id) === '' || $id === '.' || $id === '..') {
                FlintException::invalid('Path IDs must be nonempty strings.');
            }
            return rawurlencode($id);
        }, $path);
        $query = isset($op['body']) ? array_intersect_key($params ?? [], array_flip($op['query'] ?? [])) : ($params ?? []);
        $body = isset($op['body']) && $params !== null ? array_diff_key($params, $query) : null;
        if (!$body && $query && !isset($op['required'])) {
            $body = null;
        }
        return $this->execute($op, $method, $path, $body, $query, $key);
    }

    public function readEvent(string $id): FlintObject
    {
        $client = clone $this;
        $client->deadline = min(3000, $this->deadline ?? 3000);
        return $client->call('GET /v1/webhook-events/{webhook_event_id}', [$id], null, null);
    }

    public function execute(array $op, string $method, #[\SensitiveParameter] string $path, #[\SensitiveParameter] ?array $body,
        #[\SensitiveParameter] array $query, ?string $key, ?string $version = null, ?int $maxRetries = null): object|string
    {
        $start = hrtime(true);
        $raw = isset($op['raw']);
        if (!isset($op['body']) && $body !== null) {
            $query += $body;
            $body = null;
        }
        $search = Wire::form($query, $op['comma'] ?? []);
        $url = $this->baseUrl . $path . ($search !== '' ? (str_contains($path, '?') ? '&' : '?') . $search : '');
        if ($op['kind'] === 'url' && !$raw) {
            return $url;
        }
        $key = Wire::key($key, $op['key']);
        $headers = $this->headers;
        $headers['user-agent'] = (isset($headers['user-agent']) ? $headers['user-agent'] . ' ' : '') . self::USER_AGENT;
        $headers['flint-version'] = Wire::header($version ?? Client::API_VERSION);
        $headers['accept'] = match ($op['kind']) {
            'blob' => 'application/pdf', 'events' => 'text/event-stream', default => 'application/json',
        };
        if ($key !== null) {
            $headers['idempotency-key'] = trim($key, " \t");
        }
        $bytes = null;
        if ($body !== null || isset($op['required'])) {
            $form = $op['body'] === 'form';
            $headers['content-type'] = $form ? 'application/x-www-form-urlencoded' : 'application/json';
            $bytes = $form ? Wire::form($body ?? []) : Wire::json($body ?? [], $op['objects'] ?? []);
        }
        $read = in_array($method, ['GET', 'HEAD'], true);
        $safe = $method === 'GET' || ($key !== null && $op['key'] !== 'none' && ($op['key'] !== 'unknown' || $maxRetries !== null));
        $end = $start + ($this->deadline ?? ($read ? 60_000 : 300_000)) * 1_000_000;
        $timeout = ($this->timeout ?? ($read ? 30_000 : 150_000)) * 1_000_000;
        if ($maxRetries !== null && ($maxRetries < 0 || $maxRetries > 2_147_483_647)) {
            FlintException::invalid('Use a nonnegative maxRetries.');
        }
        $until = min($end, $start + $timeout);
        $limit = $until === $end ? 'deadline_exceeded' : 'request_timeout';
        if ($until <= hrtime(true)) {
            throw new FlintException($limit, self::message($limit));
        }
        if ($this->signal && ($this->signal)()) {
            throw new FlintException('request_cancelled', 'The call was cancelled before sending.');
        }
        // Resolve once. Rotating a token between attempts can change the key's namespace.
        $provider = $this->credential ?? $this->apiKey;
        if (!isset($op['anonymous']) && $provider) {
            try {
                $headers['authorization'] = 'Bearer ' . Wire::header($provider($until));
            } catch (\Throwable $e) {
                throw match (true) {
                    TokenSource::isProvider($provider) && ($until <= hrtime(true) || ($e instanceof FlintException && $e->errorCode === 'deadline_exceeded'))
                        => new FlintException($limit, self::message($limit)),
                    $e instanceof FlintException && $e->errorCode === 'credential_error' && $e->outcome === 'not_applied' => $e,
                    default => new FlintException('credential_error', 'The API credential could not be loaded.'),
                };
            }
        }
        $uncertain = $unanswered = false;
        $lastHeaders = null;
        for ($attempt = 0; ; $attempt++) {
            $remaining = self::left($until);
            if ($remaining <= 0 || ($this->signal && ($this->signal)())) {
                $code = $remaining > 0 ? 'request_cancelled' : ($until === $end ? 'deadline_exceeded' : 'request_timeout');
                throw new FlintException($code, self::message($code), $uncertain ? 'unknown' : 'not_applied',
                    idempotencyKey: $attempt ? $key : null, unanswered: $unanswered, headers: $lastHeaders);
            }
            $meta = $failure = $error = $oauth = $detail = null;
            $kind = $op['kind'];
            try {
                $reply = ($this->transport)(new Http\Request($method, $url, $headers, $bytes, $remaining, $kind === 'events', $this->signal));
                $meta = new Response($reply->status, $reply->headers, $key);
                $lastHeaders = $meta->headers;
                $status = $meta->status;
                if ($raw && (!in_array($kind, ['events', 'blob', 'void'], true) || self::media($reply) === 'application/json')) {
                    $kind = 'json';
                }
                if ($kind === 'download' && $status === 307) {
                    $location = $reply->headers['location'] ?? '';
                    unset($reply);
                    $download = $this->download($location, $url, $until);
                    $lastHeaders = $download->headers;
                    if ($download->status < 200 || $download->status >= 300) {
                        throw new \RuntimeException('download_error');
                    }
                    return new Download($download, $meta);
                }
                if ($status >= 300 && $status < 400) {
                    $failure = 'unexpected_redirect';
                } elseif ($status >= 200 && $status < 300) {
                    if ($kind === 'void' || $method === 'HEAD' || ($raw && in_array($status, [204, 205]))) {
                        return $meta;
                    }
                    if ($kind === 'blob') {
                        return new Download($reply, $meta);
                    }
                    if ($kind === 'events') {
                        if (self::media($reply) === 'text/event-stream') {
                            return new EventStream($reply, $meta);
                        }
                        $failure = 'unexpected_content_type';
                    } else {
                        $json = json_decode($reply->text(), flags: JSON_THROW_ON_ERROR);
                        if (is_array($json->meta->warnings ?? null)) {
                            $meta->warnings = FlintObject::build($json->meta->warnings, [Model\ResponseWarning::class]);
                        }
                        if ($kind === 'page') {
                            $next = fn ($token) => $this->execute($op, $method, $path, $body, array_replace($query, ['page_token' => $token]), $key);
                            $seen = is_string($query['page_token'] ?? null) ? [$query['page_token'] => true] : [];
                            return new Page($json, $meta, $op, $next, $seen);
                        }
                        $value = $kind === 'json' ? $json : ($json->data ?? null);
                        $type = $raw ? null : ($op['type'] ?? null);
                        if (is_string($type)) {
                            return new $type($value, $meta);
                        }
                        return is_object($value) ? FlintObject::build($value, $type, $meta) : new FlintObject($value, $meta);
                    }
                } else {
                    $json = json_decode($reply->text());
                    $error = self::envelope($json->error ?? null, $reply->status);
                    $failure = $error->code ?? 'http_error';
                    if ($error) {
                        $detail = str_replace([$bytes ?? '', substr($headers['authorization'] ?? '', 7)], '[redacted]', $error->message);
                    }
                    if (!$error && ($op['body'] ?? '') === 'form' && is_string($json->error ?? null) && preg_match('/^[a-z][a-z0-9_]*$/D', $json->error)) {
                        $failure = $json->error;
                        $oauth = $json;
                        $detail = is_string($json->error_description ?? null) ? $json->error_description : null;
                    }
                    if ($detail && ($op['body'] ?? '') === 'form') {
                        foreach ($body ?? [] as $name => $value) {
                            if (is_string($value) && preg_match('/token$|secret$|^client_assertion$|^code(_verifier)?$/D', $name)) {
                                $detail = str_replace($value, '[redacted]', $detail);
                            }
                        }
                    }
                }
            } catch (\Throwable $e) {
                $failure = match ($e->getMessage()) {
                    'request_timeout' => $until === $end ? 'deadline_exceeded' : 'request_timeout',
                    'request_cancelled', 'invalid_redirect', 'download_error' => $e->getMessage(),
                    default => !$meta ? 'connection_error' : ($meta->status < 300 ? 'unreadable_response' : 'http_error'),
                };
                if ($failure === 'connection_error') {
                    $detail = Http\Curl::failure($e);
                }
            }
            // Only a recorded refusal can settle an earlier attempt still in flight.
            $uncertain = !$read && (($error->outcome ?? null) !== 'not_applied' || ($uncertain && !$meta->replayed));
            $unanswered = $uncertain && ($unanswered || (!$error && !$oauth));
            $again = !$meta || in_array($meta->status, [429, 500, 502, 503, 504], true)
                || in_array($failure, ['unreadable_response', 'download_error', 'request_timeout', 'deadline_exceeded'], true);
            $advice = $error ? $error->remediation->retry : (!$oauth && $safe && $again ? 'same_request' : 'none');
            $retry = in_array($advice, ['same_request', 'after_refresh'], true) && $failure !== 'request_cancelled' ? $advice : 'none';
            $remaining = self::left($end);
            $wait = self::delay($meta ? $lastHeaders : [], $attempt, $remaining);
            if (!$safe || $retry !== 'same_request' || $attempt >= ($maxRetries ?? $this->retries)
                || $failure === 'deadline_exceeded' || $wait >= $remaining) {
                throw new FlintException($failure, $detail ?: self::message($failure, $meta), $uncertain ? 'unknown' : 'not_applied',
                    $retry, $meta?->status, $error->request_id ?? $meta?->requestId, $key,
                    is_string($error->param ?? null) ? $error->param : null,
                    is_string($error->remediation->next_steps ?? null) ? $error->remediation->next_steps : null,
                    $error || $oauth ? new FlintObject($error ?? $oauth) : null, unanswered: $unanswered, headers: $lastHeaders);
            }
            $wake = hrtime(true) + $wait * 1_000_000;
            while (($ms = self::left($wake)) > 0 && !($this->signal && ($this->signal)())) {
                usleep(min($ms, $this->signal ? 20 : 900) * 1000);
            }
            $until = min($end, hrtime(true) + $timeout);
        }
    }

    public static function left(int $end): int
    {
        return (int) ceil(($end - hrtime(true)) / 1_000_000);
    }

    private static function media(Http\Response $reply): string
    {
        return strtolower(trim(explode(';', $reply->headers['content-type'] ?? '')[0]));
    }

    private function download(#[\SensitiveParameter] string $url, #[\SensitiveParameter] string $from, int $end): Http\Response
    {
        if (str_starts_with($url, '//')) {
            $url = parse_url($from, PHP_URL_SCHEME) . ':' . $url;
        } elseif (str_starts_with($url, '/')) {
            $url = preg_replace('~^(https?://[^/]+).*~', '$1', $from) . $url;
        } elseif ($url !== '' && !parse_url($url, PHP_URL_SCHEME)) {
            $url = dirname(explode('?', $from, 2)[0]) . '/' . $url;
        }
        $parts = parse_url($url);
        if (!isset($parts['host']) || !in_array($parts['scheme'] ?? '', ['http', 'https'], true) || isset($parts['user'])) {
            throw new \RuntimeException('invalid_redirect');
        }
        $remaining = self::left($end);
        if ($remaining <= 0) {
            throw new \RuntimeException('request_timeout');
        }
        return ($this->transport)(new Http\Request('GET', $url, [], null, $remaining, signal: $this->signal));
    }

    private static function envelope(#[\SensitiveParameter] mixed $error, int $status): ?object
    {
        foreach (['code', 'type', 'error_source', 'doc_url'] as $field) {
            if (!is_string($error->$field ?? null) || $error->$field === '') {
                return null;
            }
        }
        return preg_match('/^[A-Z][A-Z0-9_]*$/D', $error->code) && is_string($error->message ?? null)
            && is_string($error->remediation->retry ?? null)
            && (Response::requestId($error->request_id ?? null) || self::firewallBlock($error, $status)) ? $error : null;
    }

    // The firewall can refuse a request before the API assigns a request ID.
    private static function firewallBlock(object $error, int $status): bool
    {
        if ($status !== 403 || $error->code !== 'FORBIDDEN' || property_exists($error, 'request_id')
            || $error->type !== 'authorization_error' || $error->remediation->retry !== 'none'
            || !is_array($error->details ?? null)) {
            return false;
        }
        foreach ($error->details as $detail) {
            if (($detail->code ?? null) === 'FORBIDDEN' && ($detail->reason ?? null) === 'request_blocked') {
                return true;
            }
        }
        return false;
    }

    private static function delay(array $headers, int $attempt, int $remaining): int
    {
        $ms = trim($headers['retry-after-ms'] ?? '');
        $after = trim($headers['retry-after'] ?? '');
        if (preg_match('/^\d+$/D', $ms)) {
            $wait = (int) $ms;
        } elseif (preg_match('/^\d+(?:\.\d+)?$/D', $after)) {
            $wait = (int) min(3_600_001, ceil((float) $after * 1000));
        } elseif ($after && ($date = strtotime($after)) !== false && gmdate('D, d M Y H:i:s \G\M\T', $date) === $after) {
            $wait = max(0, $date * 1000 - (int) floor(microtime(true) * 1000));
        } else {
            return random_int(250, 500) * 2 ** min($attempt, 4);
        }
        if (!$wait || $wait >= $remaining) {
            return $wait;
        }
        // Leave at least half the time after the mandatory wait for the next attempt.
        $extra = min(5000, max(500, intdiv($wait, 4)), intdiv($remaining - $wait, 2));
        return $wait + random_int(0, $extra);
    }

    private static function message(string $code, ?Response $response = null): string
    {
        return match ($code) {
            'request_cancelled' => 'The call was cancelled.',
            'deadline_exceeded' => 'The call deadline expired.',
            'request_timeout' => 'The request attempt timed out.',
            'unreadable_response' => 'Flint returned an unreadable response.',
            default => $response ? "The Flint request failed with HTTP $response->status." : 'The Flint request did not get a response.',
        };
    }
}

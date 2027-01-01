<?php

declare(strict_types=1);

namespace Flint;

require __DIR__ . '/bootstrap.php';

$input = input();
// Verify against the same second that the fixture was signed in Node.
define('FIXTURE_TIME', $input->now);
function time(): int
{
    return FIXTURE_TIME;
}

foreach ($input->cases as $i => $case) {
    $requests = [];
    $transport = static function (Http\Request $request) use ($case, $input, &$requests) {
        $path = parse_url($request->url, PHP_URL_PATH);
        $requests[] = [$request->method . ' ' . $path, $request->url, $request->headers];
        if ($path === '/.well-known/jwks.json') {
            return new Http\Response($case->jwksStatus ?? 200, ['Cache-Control' => 'max-age=60'], json_encode(['keys' => [$case->jwk]]));
        }
        if (!empty($case->readBack->drop)) {
            throw new \RuntimeException($request->headers['authorization']);
        }
        return new Http\Response($case->readBack->status, ['Flint-Version' => Client::API_VERSION], json_encode($case->readBack));
    };
    $client = new Client("fixture-$i", $input->origin, maxRetries: 0, transport: $transport, webhookIssuer: $input->origin);
    try {
        $options = (array) $case->options;
        $options['body'] = ($case->input ?? '') === 'parsed' ? $case->event : $case->body;
        $options['headers'] = (array) $case->headers;
        $event = $client->webhooks->verify(...$options);
        check(!isset($case->expect->error), "$case->name accepted");
        check($event->event_type === $case->expect->eventType && $event->webhook_event_id === $case->event->webhook_event_id, $case->name);
        check($event->api_version === ($case->expect->date === '$date' ? Client::API_VERSION : $case->expect->date), $case->name);
        check($event->event_source === $case->event->event_source, $case->name);
        check(($event->read_back ?? false) === isset($case->readBack), $case->name);
        if ($event->event_type === 'order.paid') {
            check($event->data->object instanceof Model\Order, 'Expected the ordinary Order model');
        }
        if (!isset($case->readBack)) {
            check(json_encode($event) === json_encode($case->event), $case->name);
        }
    } catch (FlintException $e) {
        check(($case->expect->error ?? null) === $e->errorCode, "$case->name got $e->errorCode");
        $message = $case->expect->phpMessage ?? $case->expect->message ?? null;
        check($message === null || $e->getMessage() === $message, "$case->name message");
        check(!$e->unanswered && $e->outcome === 'not_applied', $case->name);
        if (!empty($case->readBack->drop)) {
            check($e->headers === null, $case->name);
        } elseif (isset($case->readBack)) {
            check($e->headers['flint-version'] === Client::API_VERSION, $case->name);
        }
        if (isset($case->jwksStatus)) {
            check($e->headers['cache-control'] === 'max-age=60', $case->name);
        }
        if (in_array($e->errorCode, ['webhook_read_failed', 'webhook_version_mismatch'])) {
            check(json_encode($e->error) === json_encode($case->event) && $e->event === $e->error, $case->name);
        }
    }
    check(array_column($requests, 0) === $case->requests, "$case->name issued unexpected requests");
    foreach ($requests as [$route, $url, $headers]) {
        $jwks = str_ends_with($route, 'jwks.json');
        check($url === $input->origin . substr($route, 4), $case->name);
        check(($headers['authorization'] ?? null) === ($jwks ? null : "Bearer fixture-$i"), $case->name);
        check($headers['user-agent'] === 'flint-php/' . Client::SDK_VERSION, $case->name);
        check(($headers['flint-version'] ?? null) === ($jwks ? null : Client::API_VERSION), $case->name);
    }
}

$loads = 0;
$status = 200;
$age = 0;
$transport = static function () use ($input, &$loads, &$status, &$age) {
    $loads++;
    return new Http\Response($status, ['Cache-Control' => 'max-age=60', 'Age' => (string) $age], json_encode(['keys' => [$input->jwt->jwk]]));
};
$cache = new class {
    public array $entries = [];
    public function get(string $key): mixed { return $this->entries[$key] ?? null; }
    public function set(string $key, mixed $value, int $ttl): void { $this->entries[$key] = $value; }
};
$verify = static function ($delivery, ?string $error = null, ?object $cache = null) use ($transport, $input) {
    $client = new Client('cache-fixture', transport: $transport, cache: $cache, webhookIssuer: $input->origin);
    try {
        $client->webhooks->verify(endpointId: $input->endpoint, body: $delivery->body, headers: (array) $delivery->headers);
        check(!$error, "Expected $error");
    } catch (FlintException $e) {
        check($error === $e->errorCode, "Expected $error, got $e->errorCode");
    }
};
$keyless = Client::withoutKey('https://proxy.invalid', $transport, $cache, webhookIssuer: $input->origin);
$keyless->webhooks->verify(endpointId: $input->endpoint, body: $input->jwt->body, headers: (array) $input->jwt->headers);
$stream = new class($input->jwt->body) {
    public function __construct(private readonly string $body) {}
    public function __toString(): string { return $this->body; }
};
$keyless->webhooks->verify(endpointId: $input->endpoint, body: $stream, headers: (array) $input->jwt->headers);
check($loads === 1 && count($cache->entries) === 1, 'Keyless custom issuer and positional cache');
$cache->entries = [];
$loads = 0;
$before = glob(sys_get_temp_dir() . '/flint_jwks_*');
$verify($input->jwt);
$verify($input->jwt);
$verify($input->rotated, 'webhook_invalid');
check($loads === 1, 'File cache shared and unknown IDs throttled');
[$file] = array_values(array_diff(glob(sys_get_temp_dir() . '/flint_jwks_*'), $before));
check((fileperms($file) & 0777) === 0600, 'Private cache');
$text = file_get_contents($file);
$entry = json_decode(substr($text, 64), true);
$entry['keys']['fixture'] = $input->planted->pem;
file_put_contents($file, substr($text, 0, 64) . json_encode($entry));
$verify($input->planted, 'webhook_invalid');
check($loads === 2, 'Changed cache must be ignored');
file_put_contents($file, str_repeat('0', 64) . json_encode($entry));
$verify($input->planted, 'webhook_invalid');
check($loads === 3, 'Planted cache must be ignored');
if (function_exists('pcntl_fork')) {
    // Concurrent cold starts must leave one complete sealed file for the parent.
    unlink($file);
    $children = [];
    for ($i = 0; $i < 4; $i++) {
        $pid = pcntl_fork();
        check($pid !== -1, 'Could not fork');
        if (!$pid) {
            $verify($input->jwt);
            exit(0);
        }
        $children[] = $pid;
    }
    foreach ($children as $pid) {
        pcntl_waitpid($pid, $exit);
        check(pcntl_wifexited($exit) && pcntl_wexitstatus($exit) === 0, 'Child could not verify the signed delivery');
    }
    $verify($input->jwt);
    check($loads === 3, 'The parent could not reuse the sealed key file');
}
$verify($input->jwt, cache: $cache);
$verify($input->jwt, cache: $cache);
check($loads === 4 && count($cache->entries) === 1, 'PSR-16 cache');
$cache->entries = [];
$age = 60;
$verify($input->jwt, cache: $cache);
$status = 503;
$verify($input->jwt, 'webhook_keys_unavailable', $cache);
$verify($input->rotated, 'webhook_keys_unavailable', $cache);
check($loads === 6, 'Expired keys must be refreshed and failed refresh stays transient');

$headers = (array) $input->jwt->headers;
$client = new Client('cache-fixture', transport: $transport, webhookIssuer: $input->origin);
$request = new class($input->jwt->body, $headers) {
    public function __construct(public string $body, public array $headers) {}
    public function getBody(): string { return $this->body; }
    public function getHeaders(): array { return $this->headers; }
};
$wordpress = new class($request) {
    public function __construct(public object $request) {}
    public function get_body(): string { return $this->request->body; }
    public function get_headers(): array { return $this->request->headers; }
};
$symfony = new class($request) {
    public object $headers;
    public function __construct(public object $request) { $this->headers = $this; }
    public function all(): array { return $this->request->headers; }
    public function getContent(): string { return $this->request->body; }
};
foreach ([$request, $wordpress, $symfony] as $adapter) {
    $event = $client->webhooks->verify($adapter, endpointId: $input->endpoint);
    check($event->data->object->order_id === 'ord_fixture', 'Framework adapter');
}
output(count($input->cases));

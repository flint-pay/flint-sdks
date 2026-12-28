<?php

declare(strict_types=1);

use Flint\{Client, FlintException, Http, PartnerApp, WorkloadIdentity};

require __DIR__ . '/bootstrap.php';
require __DIR__ . '/sign-in-cache.php';

function privateOutput(mixed $item): void
{
    ob_start();
    var_dump($item);
    $text = ob_get_clean() . print_r($item, true) . json_encode($item);
    if ($item instanceof Throwable) {
        $text .= (string) $item . print_r($item->getTrace(), true) . serialize($item);
    }
    check(!preg_match('/-----BEGIN PRIVATE KEY|secret[-.]marker|eyJhbGci|f[wp]at_/', $text), 'Credential in diagnostic output');
}

$input = input();
$grants = 0;
$refuse = false;
$transport = static function (Http\Request $request) use (&$grants, &$refuse): Http\Response {
    privateOutput($request);
    if (!str_ends_with($request->url, '/oauth/token')) {
        return new Http\Response(200, body: '{"data":{}}');
    }
    check($request->timeoutMs <= 10000, 'Sign-in timeout');
    $grants++;
    parse_str($request->body, $params);
    if ($refuse) {
        $echo = $params['subject_token'] ?? $params['client_assertion'];
        return new Http\Response(401, body: json_encode(['error' => 'invalid_client', 'error_description' => "Rejected $echo"]));
    }
    $cloud = isset($params['subject_token']);
    return new Http\Response(200, body: json_encode([
        'access_token' => ($cloud ? 'fwat_' : 'fpat_') . "secret-marker$grants", 'expires_in' => 900,
        'mode' => $params['mode'] ?? 'live', 'workload_identity_id' => $params['workload_identity_id'] ?? null,
    ]));
};
$cache = new MemoryCache();
$install = ['merchant_id' => 'mer_a', 'mode' => 'live'];
$partner = static fn ($id = 'fpc_app') => new PartnerApp($id, $input->pem, cache: $cache, transport: $transport);
$app = $partner();
$client = $app->merchant($install);
$client->orders->list();
foreach (["\n", '\n', '\r\n', ' '] as $separator) {
    $formatted = str_replace("\n", $separator, $input->pem);
    (new PartnerApp('fpc_app', $formatted, cache: $cache, transport: $transport))->merchant($install)->orders->list();
}
check($grants === 1 && count($cache->entries) === 1, 'Shared cache');
$seal = hash_hmac('sha256', 'Flint partner token cache', $input->pem, true);
$tokens = (new ReflectionProperty($app, 'tokens'))->getValue($app);
foreach ([[$app, 'seal'], [$tokens['live'], 'secret']] as [$object, $field]) {
    $wrapper = (new ReflectionProperty($object, $field))->getValue($object);
    check($wrapper instanceof SensitiveParameterValue && hash_equals($seal, $wrapper->getValue()), 'Protected cache key');
    check(!str_contains(var_export($object, true), var_export($seal, true)), 'Sealing key in exported object');
}
$name = array_key_first($cache->entries);
$raw = base64_decode($cache->entries[$name], true);
check(!str_contains($raw, 'secret-marker'), 'Sealed token');
$raw[12] = ~$raw[12];
$cache->entries[$name] = base64_encode($raw);
$partner()->merchant($install)->orders->list();
check($grants === 2, 'Tampered tag');
$partner('fpc_second')->merchant($install)->orders->list();
check($grants === 3, 'Client identity is part of the cache key');
$cache->entries[$name] = end($cache->entries);
$partner()->merchant($install)->orders->list();
check($grants === 4, 'A sealed entry belongs to just one client');
$cache->entries[$name] = 'bad';
$partner()->merchant($install)->orders->list();
check($grants === 5, 'Short cache entry');

$broken = new class {
    public function get(string $key): never { throw new RuntimeException('get failed'); }
    public function set(string $key, mixed $data, int $ttl): never { throw new RuntimeException('set failed'); }
};
$jwt = 'platform.secret.marker';
$cloud = static fn ($cache) => WorkloadIdentity::token('wid_1', static fn () => $jwt, cache: $cache, transport: $transport);
$provider = $cloud($broken);
$worker = new Client($provider, transport: $transport);
$worker->orders->list();
$worker->orders->list();
check($grants === 6, 'Broken cache still uses the in-process token');
$shared = new MemoryCache();
check($cloud($shared)() === $cloud($shared)() && $grants === 7, 'Workload cache opt-in');
foreach ([$app, $client, $provider, $cloud($shared), $worker] as $value) {
    privateOutput($value);
}
$refuse = true;
foreach ([
    static fn () => new PartnerApp('fpc_app', "-----BEGIN PRIVATE KEY-----\nsecret-marker\n-----END PRIVATE KEY-----"),
    static fn () => (new Client($cloud(null), transport: $transport))->orders->list(),
    static fn () => (new PartnerApp('fpc_app', $input->pem, transport: $transport))->merchant($install)->orders->list(),
    static fn () => (new PartnerApp('fpc_app', assertion: static fn () => throw new RuntimeException($jwt)))->clientAuthentication(),
] as $run) {
    try {
        $run();
        throw new RuntimeException('Expected a credential error');
    } catch (FlintException $e) {
        privateOutput($e);
        check($e->errorCode === 'credential_error' && $e->outcome === 'not_applied' && !$e->unanswered, 'Credential error');
    }
}
foreach (['fpat_', 'fwat_'] as $prefix) {
    $api = new Flint\Core\Engine('https://example.com', 'https://example.com', $transport, null);
    $api->apiKey = static fn () => $prefix . 'secret-marker';
    try {
        (new Flint\Core\SigningKeys($api))->get('fixture');
    } catch (FlintException $e) {
        check($e->errorCode === 'webhook_keys_unavailable', 'Missing JWKS');
    }
}
check(!glob(sys_get_temp_dir() . '/flint_jwks_*'), 'Rotating tokens must not leave files');
output(true);

<?php

declare(strict_types=1);

use Flint\{Client, Http, PartnerApp, WorkloadIdentity};

require __DIR__ . '/bootstrap.php';
require __DIR__ . '/sign-in-cache.php';

$input = input();
$cache = new MemoryCache();
$platform = static fn () => 'a.b.c';
$verify = static fn (Client $client) => $client->webhooks->verify(endpointId: $input->endpoint,
    body: $input->delivery->body, headers: (array) $input->delivery->headers);

if (isset($input->baseUrl)) {
    $baseUrl = $input->baseUrl;
    $token = WorkloadIdentity::token('wid_owner', $platform, cache: $cache, baseUrl: $baseUrl);
    $owner = new Client($token, $baseUrl, cache: $cache, webhookIssuer: $baseUrl);
    $app = new PartnerApp('fpc_app', $input->pem, cache: $cache, baseUrl: $baseUrl);
    $event = $verify($owner);
    check($event->event_source === 'installed_merchants', 'Installed merchant event');
    $app->merchant($event->source)->orders->get($event->data->object->order_id);
    output(true);
    return;
}

$requests = [];
$transport = static function (Http\Request $request) use ($input, &$requests): Http\Response {
    $requests[] = $request->url;
    return new Http\Response(200, ['Cache-Control' => 'max-age=60'], json_encode(['keys' => [$input->delivery->jwk]]));
};
$keys = 'https://api.withflintpay.com/.well-known/jwks.json';
$app = new PartnerApp('fpc_app', $input->pem, cache: $cache, transport: $transport);
foreach (['mer_a', 'mer_b'] as $merchant) {
    $verify($app->merchant(['merchant_id' => $merchant, 'mode' => 'live']));
}
check($requests === [$keys], 'Partner clients share signing keys');
$cache = new MemoryCache();
for ($i = 0; $i < 2; $i++) {
    $token = WorkloadIdentity::token('wid_owner', $platform, cache: $cache, transport: $transport);
    $verify(new Client($token, cache: $cache, transport: $transport));
}
$verify(Client::withoutKey(transport: $transport, cache: $cache));
check($requests === [$keys, $keys], 'Workload and keyless clients share signing keys');
$requests = [];
$verify(new Client(WorkloadIdentity::token('wid_owner', $platform, transport: $transport), transport: $transport));
check($requests === [$keys], 'Verification without a cache signed in');
output(true);

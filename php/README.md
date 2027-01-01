# Flint SDK for PHP

Use 64-bit PHP 8.2 or later with cURL and JSON. Set `FLINT_API_KEY` on your
server and load the package through Composer or the included `autoload.php`.
Amounts are integers in minor units. For USD, `2500` is $25.00.

```php
use Flint\Client;

$flint = new Client();
$order = $flint->orders->create([
    'line_items' => [[
        'type' => 'custom',
        'name' => 'Design consultation',
        'quantity' => 1,
        'unit_price_money' => ['amount' => 2500, 'currency' => 'USD'],
        'fulfillment' => ['requirement' => 'none'],
    ]],
], idempotencyKey: "order:$cartId");

echo $order->order_id;
```

Pass path IDs first, then one array of params. Omit a field to leave it out
of the request. Pass `null` to send JSON null where the API allows it.
You can pass a `DateTimeInterface` for a timestamp.

Results are read-only. A missing documented field reads as `null`.
Use `array_key_exists('buyer_note', $order->toArray())` to distinguish an
omitted field from an explicit null. `json_encode($order)` keeps empty
objects and lists distinct.

Dumps and serialized results contain the data Flint returned. This can
include checkout links, invoice links, newly issued API keys and gift card
codes. Choose which fields to log, cache or queue.

## Pay and recover

Save your params and a unique key for each payment or refund **before**
sending it. Use both again if you need to resume that action after a timeout
or restart. When a key is optional, the SDK generates one for that call.
A process that stops mid-payment can lose a generated key.

Use 1 to 255 printable ASCII characters after trimming leading and trailing
spaces and tabs. Encode other text with `rawurlencode($id)` before the first
request. If another client already sent a key with other characters, retry
with that client and the original key.

For the new order above, use the total the buyer approved. Here,
`saveRequest` stores the order ID, key and params securely in your app
before the first attempt.

```php
use Flint\FlintException;

$paymentKey = "pay:$paymentId";
$payment = [
    'action' => 'pay',
    'expected_outstanding_money' => $order->pricing_amounts->total_money->toArray(),
    'payment_source' => [
        'credential_type' => 'stripe_confirmation_token',
        'stripe' => ['confirmation_token' => $confirmationToken],
    ],
];
saveRequest($order->order_id, $paymentKey, $payment);

try {
    $paid = $flint->orders->pay($order->order_id, $payment, idempotencyKey: $paymentKey);
    $status = $paid->order_payment_attempt?->status;
} catch (FlintException $e) {
    if ($e->outcome === 'unknown') {
        // The payment may have gone through. Keep the same key.
        markForReconciliation($order->order_id, $e->idempotencyKey);
    }
    throw $e;
}
```

A decline can be a successful HTTP response. Check the payment attempt
before fulfilling the order. For `retry` of `same_request`, send the saved
params with the original key. For `after_refresh`, read the resource and
follow `nextSteps`. Read Flint's code from `$e->errorCode` and the full
error from `$e->error`. `$e->getCode()` returns the HTTP status, or zero
if there was no response.

Reads and calls that never went out report `not_applied`. Once a write may
have gone through, only a success or a replayed `not_applied` settles it.

If `$e->unanswered` is true, at least one write attempt got no readable
answer. Tell the buyer the payment may have gone through. If you retry,
reuse the same key and params. If Flint refused the payment and `unanswered`
is false, show Flint's message even when the outcome is unknown.
`$e->error?->details` lists the facts Flint gave, each with a `code` and often a `reason`.
`$e->headers` holds the last response's headers or `null` if none arrived.
Read the retry delay with `$e->headers['retry-after'] ?? null`.
For a positive `Retry-After` or `Retry-After-Ms`, the SDK waits at least that
long before retrying. To spread out retries, it adds a random delay of up to
500 ms or 25% of the wait, whichever is longer. The extra delay never exceeds
5 seconds or half the time left after the required wait.

`$order->response()` includes the status, headers, request ID, served date,
replay flag, key and warnings. If `replayed` is true and `apiVersion` differs
from `Client::API_VERSION`, read the resource by ID to get its current shape.

To refund a paid order in full, save a separate key for the refund.

```php
$refundKey = "refund:$refundId";
$params = ['refund_type' => 'full', 'order_id' => $order->order_id];
saveRequest($order->order_id, $refundKey, $params);
$refund = $flint->refunds->create($params, idempotencyKey: $refundKey);
```

For a refund that issues store credit, save `$refund->gift_card_codes`
securely. If `$refund->response()->warnings` includes
`replacement_codes_unavailable`, repeat the same refund with the same key
to recover the codes. Refund reads, lists and events omit them.

## Set a context and read pages

```php
$merchant = $flint->with(merchantId: $merchantId, mode: 'test', sandboxId: $sandboxId);
$page = $merchant->orders->list(['page_size' => 20]);
$firstPage = $page->data;
$nextPage = $page->nextPage();

foreach ($merchant->orders->list(['payment_status' => ['paid']]) as $order) {
    echo $order->order_id;
}
```

`with()` returns a new client. Use `with(token: $token)` for a partner,
checkout or customer credential. Use `Client::withoutKey()` when a request
needs no credential. Passing `apiKey: null` raises an error.

The SDK allows two retries by default. Reads have a 30-second timeout per
attempt and a 60-second deadline. Writes have 150 seconds per attempt and
300 seconds in total. Set `with(timeoutMs: 5000, deadlineMs: 15000)` to
stay below your web server's limit. The deadline includes retry waits.
A credential provider or custom transport runs synchronously and must
enforce its own time limit. On builds without `CURLOPT_QUICK_EXIT`, cURL
may wait for a stalled DNS lookup to finish after the timeout expires.

Each write opens a fresh connection. Command-line workers with
`pcntl_fork` or `pcntl_rfork` enabled, and PHP with Swoole loaded, also open
a connection for each read.
On PHP builds without cURL's pre-request callback, writes use HTTP/1.1 to
prevent automatic HTTP/2 resends.

## Fake a response in a test

Pass a `transport:` closure to run your application code without a network call.

```php
use Flint\Http\Request;
use Flint\Http\Response;

$fake = new Client('test-fixture', transport: static function (Request $request): Response {
    assert($request->method === 'GET');
    return new Response(200, body: '{"data":{"order_id":"ord_fixture"}}');
});
assert($fake->orders->get('ord_fixture')->order_id === 'ord_fixture');
```

If your transport calls a server, send one attempt within `$request->timeoutMs`,
open a new connection for each write and disable redirects and automatic retries.

## Verify webhooks

For a JWT endpoint, enable PHP's OpenSSL extension and pass the endpoint
ID from your configuration. For HMAC, pass `secret: $configuredSecret`.
Never select the verifier from request headers.

```php
use Flint\Model\Order;

try {
    $event = $flint->webhooks->verify(endpointId: $configuredEndpointId);
} catch (FlintException $e) {
    http_response_code($e->errorCode === 'webhook_invalid' ? 400 : 500);
    return;
}

switch ($event->event_type) {
    case 'order.paid':
        $order = $event->data->object;
        if (!$order instanceof Order) {
            http_response_code(500);
            return;
        }
        recordOnce($event->webhook_event_id, $order->order_id);
        break;
    default:
        // Acknowledge event types you don't handle, including new types.
        break;
}
http_response_code(204);
```

`verify()` reads PHP's incoming request. You can also pass a Laravel,
Symfony, PSR-7 or WordPress request as the first argument, or pass `body:`
and `headers:` with the original bytes. Set `webhookIssuer:` if your endpoint
uses another issuer. Pass a PSR-16 cache with `cache:` to reuse public
signing keys. With a fixed API key, the client can also keep them in
a private temp file sealed with your key.

For `webhook_invalid`, log the error message privately and send the caller a plain HTTP 400.

If the event's own `api_version` indicates a different payload shape,
the SDK reads the event back from Flint. `webhook_read_failed` and
`webhook_version_mismatch` carry the verified original in `$e->event`.
Return HTTP 500 for either, or for `webhook_keys_unavailable`, so Flint retries.

## Connect a merchant to your partner app

Register your redirect URI and the public half of a P-256 key with Flint.
Enable OpenSSL and keep the unencrypted PKCS#8 PEM on your server. Set
`keyId:` when rotating keys at a JWKS URL. You can also pass an `assertion:`
closure instead of a private key to get a signed JWT from a key service
or a registered OIDC provider. Use your server-side session for `$session`.
With native PHP, call `session_start()` and set `$session = &$_SESSION;`.

```php
use Flint\PartnerApp;

$app = new PartnerApp($clientId, $privateKey, cache: $cache);
requireAccess($studioId);
['url' => $url, 'state' => $state, 'attempt' => $attempt] = $app->startInstall([
    'redirect_uri' => 'https://example.com/flint/callback', 'mode' => 'test',
]);
$session['flint'][$state] = ['studioId' => $studioId, 'attempt' => $attempt];
header("Location: $url");
```

Keep attempts in the current browser's server-side session, indexed by
`state` so two tabs can connect different customers. Each attempt holds
the PKCE verifier and expires after one hour. You can also pass `scope`,
`merchant_id` and, in test mode, `sandbox_id`.

In the callback, remove only that attempt and check that the current
user can still connect the customer who started the install.

```php
$state = is_string($_GET['state'] ?? null) ? $_GET['state'] : '';
$saved = $session['flint'][$state] ?? null;
unset($session['flint'][$state]);
if (!$saved) {
    throw new RuntimeException('Start the install again.');
}

requireAccess($saved['studioId']);
$install = $app->finishInstall($_GET, $saved['attempt']);
confirmAccountName($saved['studioId'], $install['merchant_id']);
saveInstall($saved['studioId'], $install);
```

If you didn't specify a merchant, show the Flint account name and ask
for confirmation before linking. Enforce one customer per `merchant_id`.
Save the returned IDs, mode and permissions. The result contains no
token. If the exchange loses its response, the install may already be
active. Send the merchant through consent again.

Use the saved install. Never take a merchant ID from request input.

```php
$merchant = $app->merchant($install);
$orders = $merchant->orders->list();
```

Each client stays with that merchant, mode and sandbox, even after
`with()`. Test installs require `sandbox_id` so a moved grant can't
silently redirect a write. Merchants share one app token per mode.

### Give a worker access to one merchant

Keep your private key on the backend. Send the worker only its 15-minute
token and the saved context over a private channel.

```php
$oauth = Client::withoutKey()->oauth;
$workerToken = $oauth->exchangeToken([
    'grant_type' => 'client_credentials', 'mode' => $install['mode'],
    'merchant_id' => $install['merchant_id'], ...$app->clientAuthentication(),
]);

// In the worker
$worker = (new Client($workerToken->access_token))->with(
    merchantId: $install['merchant_id'], mode: $install['mode'],
    sandboxId: $install['sandbox_id'] ?? null,
);
```

Call `clientAuthentication()` again for every exchange or revocation.
Revoke a worker token when the worker finishes. For a merchant signup,
exchange each mode's code with the original PKCE verifier and omit
`redirect_uri`. To compare installs with your records, use a live app
token without merchant headers.

```php
$oauth->revokeToken(['token' => $workerToken->access_token, ...$app->clientAuthentication()]);

$signup = $oauth->exchangeToken([
    'grant_type' => 'authorization_code', 'code' => $signupCode,
    'code_verifier' => $signupVerifier, ...$app->clientAuthentication(),
]);

$live = $oauth->exchangeToken([
    'grant_type' => 'client_credentials', 'mode' => 'live', ...$app->clientAuthentication(),
]);
foreach ((new Client($live->access_token))->partnerApps->listInstalls($install['partner_app_id']) as $record) {
    compareInstall($record->partner_app_install_id);
}
```

## Sign in from CI or a cloud server

Configure a workload identity in Flint. Supply a closure that reads a
current OIDC token for `https://api.withflintpay.com` each time it runs.
Set a timeout for network calls in the closure. This example reads a
projected Kubernetes token. Only local development uses a sandbox API key.

```php
use Flint\WorkloadIdentity;

$platformToken = static fn () => file_get_contents('/var/run/secrets/flint/token')
    ?: throw new RuntimeException('Could not read the platform token.');
$cloud = getenv('APP_ENV') === 'local'
    ? new Client()
    : new Client(WorkloadIdentity::token($identityId, $platformToken, cache: $cache), cache: $cache);
```

Under PHP-FPM, pass a private PSR-16 cache to both the token provider
and the client to share tokens and webhook signing keys across page loads.
Without one, each page signs in again. Flint limits a partner app
to 600 sign-ins per minute. The SDK seals partner tokens with a key
derived from the private key. For workloads and apps using `assertion:`,
passing `cache:` opts into storing tokens unsealed. Anyone who can read
or write that cache can act as your app. Protect it like your private key.

Partner and workload sign-in never fall back to `FLINT_API_KEY`. A sign-in
failure returns `credential_error`. If the API call's own timeout or
deadline expires during sign-in, you get `request_timeout` or
`deadline_exceeded`. In all three cases, the SDK hasn't sent the API call,
so `outcome` is `not_applied` and `unanswered` is `false`.

The SDK renews partner and workload tokens automatically. On AWS request
`DurationSeconds` of 900 to leave time for payment retries. Shorter tokens
work, but a call keeps its original token through retries. If it expires
or Flint returns 401, a payment can stay `unknown`. Fix the credential
and send the same params with the same key. A workload identity shares keys
with its merchant's API keys. An install has its own, so retry under the same
install: switching to the merchant's API key can charge twice.

## Handle installed merchant webhooks

Verify the delivery with your configured endpoint ID before using
`source`. If the payload shape changed, the SDK reads the platform's
copy of the event. It belongs to the app owner's live account, even
for a test install. An install token can't read it.

Use a live workload identity for the app owner with `webhooks.read`
and permission to read the resource, such as `commerce.orders.read`
for an order. This example uses the platform token function above.

```php
$owner = new Client(
    WorkloadIdentity::token($ownerIdentityId, $platformToken, cache: $cache),
    cache: $cache,
);

$event = $owner->webhooks->verify(endpointId: $configuredEndpointId);
if ($event->event_source === 'installed_merchants' && $event->source !== null) {
    $sender = $app->merchant($event->source);
}
```

Without an owner credential, set the endpoint to the SDK's API date
and verify with `Client::withoutKey(cache: $cache)`. A delivery that
needs a read-back will fail with `webhook_read_failed`.

## Other responses and API dates

- Downloads have `filename`, `contents()`, `stream()` and `saveTo($path)`.
- Iterate `$flint->webhookEvents->stream()` to read live events. The SDK
  ends the stream on disconnect. Reconnect with the last event ID if needed.
- `$flint->oauth->authorizeUrl($params)` builds the URL for the merchant's browser.
- `$flint->request('GET', '/v1/orders', version: '2026-02-01')` returns the
  whole JSON response. A write to an unknown route is sent once unless
  you pass both `idempotencyKey:` and `maxRetries:` on that call.

## Check param names with PHPStan

The package includes a rule for misspelled keys in params. The PHPStan
extension installer loads it automatically. Otherwise add this to your config.

```neon
includes:
    - vendor/flintpay/flint/php/phpstan.neon
```

[API reference](https://developers.withflintpay.com/reference/?ref=github-flint-sdks) · [API releases](https://developers.withflintpay.com/changelog?ref=github-flint-sdks)

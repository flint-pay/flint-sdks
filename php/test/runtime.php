<?php

declare(strict_types=1);

use Flint\{Client, FlintException, FlintObject, Http, Model};

require __DIR__ . '/bootstrap.php';

function failure(Closure $call, string $code): FlintException
{
    try {
        $call();
    } catch (FlintException $e) {
        check($e->errorCode === $code, "Expected $code, got $e->errorCode");
        return $e;
    }
    throw new RuntimeException("Expected $code");
}

function privateOutput(object $value): void
{
    ob_start();
    var_dump($value);
    $text = ob_get_clean() . print_r($value, true) . json_encode($value);
    if ($value instanceof Throwable) {
        $text .= (string) $value . print_r($value->getTrace(), true);
    }
    try {
        $text .= serialize($value);
    } catch (LogicException $error) {
        $text .= $error->getMessage();
    }
    foreach (['credential-marker', 'body-marker', 'token-marker', 'header-marker'] as $secret) {
        check(!str_contains($text, $secret), 'Private data in ' . $value::class);
    }
}

$captured = null;
$transport = static function (Http\Request $request) use (&$captured) {
    $captured = $request;
    return new Http\Response(400, ['X-Private' => 'header-marker'], json_encode(['error' => [
        'code' => 'INVALID_REQUEST', 'type' => 'validation_error',
        'message' => 'Check the order. ' . $request->body . ' ' . ($request->headers['authorization'] ?? ''),
        'request_id' => 'req_01KWM6WAHG3N9Q8T2V5XRZ7C4A', 'doc_url' => 'https://flint.invalid/errors',
        'error_source' => 'caller', 'remediation' => ['retry' => 'none', 'next_steps' => 'body-marker'],
        'details' => [['message' => 'credential-marker']],
    ]]));
};
$client = (new Client('credential-marker', transport: $transport))->with(token: 'token-marker');
$error = failure(fn () => $client->orders->create(['buyer_note' => 'body-marker']), 'INVALID_REQUEST');
check($error->error->details[0]->message === 'credential-marker', 'Raw error inaccessible');
check($error->headers === ['x-private' => 'header-marker'] && !$error->unanswered, 'Readable refusal with headers');
check($error->getMessage() === 'Check the order. [redacted] Bearer [redacted]', 'Flint error message');
check((new RuntimeException('wrapped', $error->getCode(), $error))->getCode() === 400, 'HTTP status in getCode');
$restored = unserialize(serialize($error));
check($restored->getCode() === 400 && $restored->headers === null && !$restored->unanswered, 'Safe exception round trip');
check($captured->headers['authorization'] === 'Bearer token-marker', 'Overridden credential');
foreach ([$error, $client, $client->orders, $captured] as $private) {
    privateOutput($private);
}
foreach (['credential-marker', static fn () => 'credential-marker'] as $credential) {
    $provider = Flint\Core\Wire::credential($credential);
    $captures = (new ReflectionFunction($provider))->getClosureUsedVariables();
    check(count($captures) === 1 && reset($captures) instanceof SensitiveParameterValue, 'Credential visible to a closure dumper');
    check($provider() === 'credential-marker', 'Unwrap the token at request time');
}
$offline = new Client('credential-marker', maxRetries: 0, transport: static function () {
    throw new RuntimeException('credential-marker body-marker');
});
privateOutput(failure(fn () => $offline->request('POST', '/unknown', ['note' => 'body-marker']), 'connection_error'));
privateOutput(failure(fn () => $client->with(headers: ['Authorization' => 'credential-marker']), 'invalid_input'));
privateOutput(failure(fn () => $client->orders->create(['buyer_note' => "body-marker\xff"]), 'invalid_input'));
privateOutput(failure(fn () => new Client("credential-marker\n"), 'invalid_input'));
privateOutput(failure(fn () => $client->webhooks->verify(secret: 'credential-marker', body: 'body-marker', headers: []), 'webhook_invalid'));
foreach ([null, '', " \t"] as $missing) {
    $error = failure(fn () => new Client($missing), 'invalid_input');
    check(str_contains($error->getMessage(), 'apiKey') && str_contains($error->getMessage(), 'FLINT_API_KEY'), 'Missing key hint');
    check($error->getCode() === 0, 'No HTTP status before sending');
    failure(fn () => $client->with(token: $missing), 'invalid_input');
}
$scope = $client->with(merchantId: 'mer_fixture', mode: 'test', sandboxId: 'sbx_fixture');
failure(fn () => $scope->with(sandboxId: null)->orders->list(), 'INVALID_REQUEST');
check(!isset($captured->headers['flint-sandbox-id']) && $captured->headers['flint-mode'] === 'test', 'Context clearing');
failure(fn () => $scope->orders->list(), 'INVALID_REQUEST');
check($captured->headers['flint-sandbox-id'] === 'sbx_fixture', 'Immutable context');
failure(fn () => Client::withoutKey(webhookIssuer: 'https://flint.invalid/path'), 'invalid_input');
$without = Client::withoutKey(transport: $transport);
failure(fn () => $without->orders->list(), 'INVALID_REQUEST');
check(!isset($captured->headers['authorization']), 'Client::withoutKey sent a credential');
foreach (['//other.invalid', '/../orders', '/%2e./orders', '/x#fragment', '/x\\else', "/\r\n"] as $path) {
    failure(fn () => $client->request('GET', $path), 'invalid_input');
}
failure(fn () => $client->request('POST', '/v1/%6Frders/ord_fixture/pay'), 'invalid_input');
failure(fn () => $client->with(timeoutMs: 2147483648), 'invalid_input');
failure(fn () => $client->with(deadlineMs: 3600001), 'invalid_input');

ini_set('serialize_precision', '3');
$reply = '{"data":{"order_id":"ord_1","pricing_amounts":{"total_money":{"amount":9007199254740991,"currency":"USD"}},"buyer_note":null,"new_field":{},"metadata":{},"line_items":[]}}';
$client = new Client('fixture', transport: static function ($req) use (&$captured, &$reply) {
    $captured = $req;
    return new Http\Response(201, [], $reply);
});
$order = $client->orders->create([
    'line_items' => [], 'metadata' => [], 'amount' => 9007199254740991, 'decimal' => 1.123456789,
    'buyer_note' => null, 'created_at' => new DateTimeImmutable('2026-03-18 12:30:00 UTC'),
]);
check($captured->body === '{"line_items":[],"metadata":{},"amount":9007199254740991,"decimal":1.123456789,"buyer_note":null,"created_at":"2026-03-18T12:30:00.000000+00:00"}', 'Exact request JSON');
check(ini_get('serialize_precision') === '3', 'Host precision was changed');
// Carbon dates are JsonSerializable, with a format that the app can change.
$carbon = new class ('2026-03-18 12:30:00.123456', new DateTimeZone('-04:00')) extends DateTimeImmutable implements JsonSerializable {
    public function jsonSerialize(): string
    {
        return $this->format('Y-m-d H:i:s');
    }
};
check(Flint\Core\Wire::json(['at' => $carbon], []) === '{"at":"2026-03-18T12:30:00.123456-04:00"}', 'Date with its own JSON format');
$yielding = new class implements JsonSerializable {
    public function jsonSerialize(): float
    {
        Fiber::suspend(ini_get('serialize_precision'));
        return 1.123456789;
    }
};
$encode = static fn () => Flint\Core\Wire::json(['nested' => (object) ['n' => $yielding]], []);
$a = new Fiber($encode);
$b = new Fiber($encode);
check($a->start() === '3' && $b->start() === '3', 'A suspended encoder changed precision for other requests');
foreach ([$a, $b] as $job) {
    $job->resume();
    check($job->getReturn() === '{"nested":{"n":1.123456789}}' && ini_get('serialize_precision') === '3', 'Overlapping JSON');
}
check($order->pricing_amounts->total_money->amount === 9007199254740991, 'Lost integer precision');
check($order->customer_id === null && !array_key_exists('customer_id', $order->toArray()), 'Missing field');
check($order->buyer_note === null && array_key_exists('buyer_note', $order->toArray()), 'Explicit null');
check($order->new_field instanceof FlintObject && $order->metadata === [] && $order->line_items === [], 'New field, map and list');
check(json_encode($order) === json_encode(json_decode($reply)->data), 'Original JSON shape');
check(unserialize(serialize($order))->toArray() === $order->toArray(), 'Queue round trip');
check(Model\Order::from(['order_id' => 'ord_fixture'])->order_id === 'ord_fixture', 'Fixture');
try {
    $order->ordr_id;
    throw new RuntimeException('Typo did not warn');
} catch (ErrorException $e) {
    check(str_contains($e->getMessage(), 'order_id'), 'Typo hint');
}
try {
    $order->order_id = 'other';
    throw new RuntimeException('Result was writable');
} catch (LogicException) {
}
foreach (['null', 'false', '7', '[]', '{}', '"legacy"'] as $data) {
    $reply = '{"data":' . $data . '}';
    $result = $client->orders->create([]);
    check($result->order_id === null && json_encode($result) === $data, 'Tolerate a differently shaped success');
}
$reply = '{"data":{"status":"future","pricing_amounts":7,"customer":false,"custom_field_answers":[{"custom_field_type":[]},{"custom_field_type":"new","field":1},null]}}';
$result = $client->orders->create([]);
check($result->pricing_amounts === 7 && $result->customer === false && $result->status === 'future', 'Odd fields');
check($result->custom_field_answers[0] instanceof FlintObject && $result->custom_field_answers[1]->field === 1, 'Unknown variant');
$reply = '{"data":{"mode":"new","flag":true}}';
check($client->deliveryPreviews->create([])->flag === true, 'New top-level variant');
$reply = '{"data":{"entries":[{"entry_type":"future","id":"a"}]}}';
$page = $client->resourceTimelines->get('ord_1', ['include' => ['first', 'second']]);
check(str_ends_with($captured->url, '?include=first%2Csecond') && iterator_to_array($page)[0]->id === 'a', 'Timeline entries');
$reply = '{"data":[{"order_id":"ord_2"}]}';
$one = $client->orders->list();
check($one->data[0] instanceof Model\Order && $one->nextPage() === null && $one->response()->status === 201, 'List result');
foreach ([$one, $one->data[0]] as $result) {
    ob_start();
    var_dump($result);
    check(str_contains(ob_get_clean(), 'ord_2'), 'Dump must show result values');
}
$reply = '{"data":{"order_id":"ord_2"}}';
check($client->orders->get('ord_2')->pricing_amounts === null, 'Inherited missing property');
$reply = '{"access_token":"credential-marker"}';
$token = $client->oauth->exchangeToken(['grant_type' => 'refresh_token', 'refresh_token' => 'fixture']);
$session = Model\CheckoutSession::from(['url' => 'https://checkout.invalid/test']);
$invoice = Model\Invoice::from(['public_url' => 'https://invoice.invalid/test']);
foreach ([$token, $session, $invoice] as $result) {
    check(unserialize(serialize($result))->toArray() === $result->toArray(), 'Queue results including links and keys');
}
$reply = '{"data":{}}';
$client->customers->create();
check($captured->body === null, 'Omitted body');
$client->customers->create([]);
check($captured->body === '{}', 'Explicit empty body');
$client->orders->pay('ord_1', ['action' => 'pay', 'expected_delivery' => [], 'expected_ship_dates' => []], 'pay-fixture');
check($captured->body === '{"action":"pay","expected_delivery":{},"expected_ship_dates":[]}', 'Tagged request JSON');
$download = new Client('fixture', transport: static fn () => new Http\Response(200, ['Content-Disposition' => 'attachment; filename="invoice.pdf"'], [str_repeat('a', 2_100_000), 'tail']));
$file = $download->invoices->getPDF('inv_1');
$path = tempnam(sys_get_temp_dir(), 'flint-pdf');
try {
    $file->saveTo($path);
    check($file->filename === 'invoice.pdf' && filesize($path) === 2100004 && str_ends_with($file->contents(), 'tail'), 'Download file');
    check($file->response()->status === 200 && fread($file->stream(), 1) === 'a', 'Download stream');
} finally {
    unlink($path);
}
output(true);

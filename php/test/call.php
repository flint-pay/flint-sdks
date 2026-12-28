<?php

declare(strict_types=1);

use Flint\{Client, FlintException, Http};

require __DIR__ . '/bootstrap.php';

$scenario = input();
$call = $scenario->call;
$cancelAt = ($call->cancel->before ?? false) ? 0 : INF;
$attempts = [];
$loads = 0;
$curl = new Http\Curl();
$transport = static function (Http\Request $request) use ($curl, &$attempts, &$cancelAt, $call): Http\Response {
    $attempts[] = $request->method;
    if (($call->cancel->afterRequest ?? 0) === count($attempts)) {
        $cancelAt = hrtime(true) + $call->cancel->ms * 1_000_000;
    }
    return $curl->send($request);
};
$key = isset($call->credential) ? static function () use (&$loads, $call) {
    $loads++;
    if ($call->credential === 'hang') {
        usleep(80000);
    }
    return "test-fixture-$loads";
} : 'test-fixture';
$client = new Client($key, $scenario->baseUrl, transport: $transport);
$result = [];
$items = [];
$start = hrtime(true);
try {
    if (isset($scenario->prime)) {
        [$group, $action] = explode('.', $scenario->prime->method);
        $client->$group->$action();
    }
    $options = (array) ($call->options ?? []);
    if (isset($call->cancel)) {
        $options['signal'] = static function () use (&$cancelAt) {
            return hrtime(true) >= $cancelAt;
        };
    }
    $idempotencyKey = $options['idempotencyKey'] ?? null;
    $version = $options['apiVersion'] ?? null;
    unset($options['idempotencyKey'], $options['apiVersion']);
    if (isset($options['headers'])) {
        $options['headers'] = (array) $options['headers'];
    }
    $client = $client->with(...(array) ($call->defaults ?? []))->with(...$options);
    $params = isset($call->params) ? (array) $call->params : null;
    if (isset($call->raw)) {
        [$verb, $path] = $call->raw;
        $value = $client->request($verb, $path, $params, idempotencyKey: $idempotencyKey, version: $version, maxRetries: $options['maxRetries'] ?? null);
    } else {
        [$group, $action] = explode('.', $call->method);
        $args = $call->ids ?? [];
        if ($params !== null) {
            $args['params'] = $params;
        }
        if ($idempotencyKey !== null) {
            $args['idempotencyKey'] = $idempotencyKey;
        }
        $value = $client->$group->$action(...$args);
    }
    switch ($call->consume ?? '') {
        case 'items':
            foreach ($value as $item) {
                $items[] = $item;
                if (isset($call->consumerMs)) {
                    usleep($call->consumerMs * 1000);
                }
            }
            $value = $items;
            break;
        case 'metadata':
            $result['response'] = $value->response();
            break;
        case 'blob':
            $value = $value->contents();
            break;
    }
    $result['value'] = $value;
} catch (FlintException $e) {
    $result['error'] = get_object_vars($e) + ['code' => $e->errorCode, 'message' => $e->getMessage()];
    check($e->getCode() === ($e->status ?? 0), 'Exception code must be an HTTP status or zero');
} catch (ArgumentCountError $e) {
    // Required keys are enforced by PHP's signature before entering the method.
    check(str_contains($e->getMessage(), 'Orders::pay()') && !isset($call->options->idempotencyKey), $e->getMessage());
    $result['signatureError'] = true;
}
output($result + compact('attempts', 'loads', 'items') + ['elapsed' => (hrtime(true) - $start) / 1e6]);

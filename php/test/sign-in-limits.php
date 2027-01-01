<?php

declare(strict_types=1);

use Flint\{Client, FlintException, Http, PartnerApp, WorkloadIdentity};

// sign-in.php supplies both the wall clock and the monotonic clock in nanoseconds.
foreach (['partner', 'workload'] as $kind) {
    $clientFor = static function (Closure $transport) use ($kind): Client {
        $assertion = static fn () => 'a.b.c';
        if ($kind === 'partner') {
            $app = new PartnerApp('fpc_app', assertion: $assertion, transport: $transport);
            return $app->merchant(['merchant_id' => 'mer_a', 'mode' => 'live']);
        }
        return new Client(WorkloadIdentity::token('wid_1', $assertion, transport: $transport), transport: $transport);
    };
    foreach ([
        // Attempt limit, call limit, optional time before a 503, expected exchange budgets, final code.
        [2000, 3000, null, [2000], 'request_timeout'],
        [3000, 2000, null, [2000], 'deadline_exceeded'],
        [2000, 3000, 750, [2000, 1250], 'request_timeout'],
        [3000, 2000, 750, [2000, 1250], 'deadline_exceeded'],
        [2000, 2000, 2000, [2000], 'deadline_exceeded'],
        [25000, 15000, null, [10000, 5000], 'deadline_exceeded'],
        [25000, 30000, null, [10000, 10000], 'credential_error'],
    ] as [$timeout, $deadline, $refusalMs, $expected, $code]) {
        $elapsed = 0;
        $grants = $payments = [];
        $transport = static function (Http\Request $request) use (&$elapsed, &$grants, &$payments, $refusalMs): Http\Response {
            if (!str_ends_with($request->url, '/oauth/token')) {
                $payments[] = $request->url;
                return new Http\Response(200, body: '{"data":{}}');
            }
            $grants[] = $request->timeoutMs;
            if (count($grants) === 1 && $refusalMs !== null) {
                $elapsed += $refusalMs * 1_000_000;
                return new Http\Response(503);
            }
            $elapsed += $request->timeoutMs * 1_000_000;
            throw new RuntimeException('request_timeout');
        };
        $client = $clientFor($transport)->with(timeoutMs: $timeout, deadlineMs: $deadline);
        try {
            $client->orders->pay('ord_a', ['action' => 'pay'], idempotencyKey: 'pay:fixture');
            throw new RuntimeException("Expected $kind $code");
        } catch (FlintException $e) {
            check($e->errorCode === $code && $grants === $expected, "$kind $timeout/$deadline got $e->errorCode " . json_encode($grants));
            check(!$payments && !$e->unanswered && $e->outcome === 'not_applied' && $e->idempotencyKey === null, 'No payment sent');
        }
    }

    $grants = $elapsed = 0;
    $used = [];
    $client = $clientFor(static function (Http\Request $request) use (&$grants, &$elapsed, &$used): Http\Response {
        if (!str_ends_with($request->url, '/oauth/token')) {
            $used[] = [$request->headers['authorization'], $request->timeoutMs];
            return new Http\Response(200, body: '{"data":{}}');
        }
        if (++$grants === 1) {
            return new Http\Response(200, body: '{"mode":"live","workload_identity_id":"wid_1","expires_in":900,"access_token":"marker"}');
        }
        $elapsed += $request->timeoutMs * 1_000_000;
        throw new RuntimeException('request_timeout');
    })->with(timeoutMs: 15000);
    $client->orders->get('ord_a');
    $clock += 600;
    $client->orders->get('ord_a');
    check($grants === 2 && $used === [['Bearer marker', 15000], ['Bearer marker', 5000]], "$kind renewal keeps usable token");
}

$arguments = null;
$provider = static function () use (&$arguments) {
    $arguments = func_get_args();
    return 'marker';
};
$client = new Client($provider, transport: static fn () => new Http\Response(200, body: '{"data":{}}'));
$client->orders->get('ord_a');
check($arguments === [], 'No arguments added to a custom provider');
try {
    $client->with(token: static fn () => throw new FlintException('deadline_exceeded', 'provider detail'))->orders->get('ord_a');
    throw new RuntimeException('Expected custom provider failure');
} catch (FlintException $e) {
    check($e->errorCode === 'credential_error' && !str_contains($e->getMessage(), 'provider detail'), 'Custom provider controls its own timeouts');
}

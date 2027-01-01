<?php

declare(strict_types=1);

namespace Flint\Core {
    function time(): int { return $GLOBALS['clock']; }
    function hrtime(bool $asNumber): int { return $GLOBALS['elapsed'] ?? \hrtime($asNumber); }
}
namespace Flint {
    function time(): int { return $GLOBALS['clock']; }
}
namespace {
    use Flint\{Client, FlintException, PartnerApp, WorkloadIdentity};

    require __DIR__ . '/bootstrap.php';

    $input = input();
    $clock = $input->epoch;
    if (isset($input->stall)) {
        $token = WorkloadIdentity::token('wid_1', static fn () => 'a.b.c', baseUrl: $input->baseUrl);
        $client = new Client($token, $input->baseUrl, timeoutMs: 2000, deadlineMs: 3000);
        $start = hrtime(true);
        try {
            $client->orders->pay('ord_a', ['action' => 'pay'], idempotencyKey: 'pay:fixture');
            throw new RuntimeException('Expected sign-in timeout');
        } catch (FlintException $e) {
            check($e->errorCode === 'request_timeout' && $e->outcome === 'not_applied' && !$e->unanswered, 'Stalled sign-in');
            output((hrtime(true) - $start) / 1_000_000);
        }
        return;
    }
    if (isset($input->limits)) {
        foreach (['timeoutMs' => 'request_timeout', 'deadlineMs' => 'deadline_exceeded'] as $option => $code) {
            $elapsed = $sent = 0;
            $platform = static function () use (&$elapsed): string {
                $elapsed += 20_000_000;
                return 'a.b.c';
            };
            $transport = static function () use (&$sent): Flint\Http\Response {
                $sent++;
                return new Flint\Http\Response(200, body: '{"workload_identity_id":"wid_1","expires_in":900,"access_token":"marker"}');
            };
            $client = new Client(WorkloadIdentity::token('wid_1', $platform, transport: $transport), transport: $transport);
            try {
                $client->with(...[$option => 10])->orders->pay('ord_a', ['action' => 'pay'], idempotencyKey: 'pay:fixture');
                throw new RuntimeException('Expected timeout');
            } catch (FlintException $e) {
                check($e->errorCode === $code && $e->outcome === 'not_applied' && !$e->unanswered && !$sent, 'No grant after slow provider');
            }
        }
        require __DIR__ . '/sign-in-limits.php';
        output(true);
        return;
    }
    $source = $input->source ?? '';
    $platform = static fn () => match ($source) {
        'throws' => throw new RuntimeException('secret-marker'),
        'junk' => 'secret-marker',
        default => "platform.secret.marker\n",
    };
    $partner = static fn () => $source === 'assertion'
        ? new PartnerApp('fpc_app', assertion: $platform, baseUrl: $input->baseUrl)
        : new PartnerApp('fpc_app', $input->pem, 'key1', baseUrl: $input->baseUrl);
    $failure = static fn (FlintException $e) => [$e->errorCode, $e->outcome, $e->retry];
    $results = [];
    if (isset($input->callbacks)) {
        $app = $partner();
        $starts = array_map(fn () => $app->startInstall((array) $input->params), array_slice($input->callbacks, 0, -1));
        foreach ($input->callbacks as $i => $callback) {
            $kind = $callback->attempt;
            ['state' => $state, 'attempt' => $attempt] = $starts[$i] ?? end($starts);
            $clock = $input->epoch + ($kind === 'expired' ? 3601 : 0);
            $query = ['state' => $state] + ($kind === 'decline' ? ['error' => 'access_denied'] : ['code' => $kind === 'reused' ? 'success' : $kind]);
            $saved = match ($kind) {
                'wrong' => $starts[$i + 1]['attempt'],
                'missing' => null,
                'malformed' => 'invalid',
                'field' => [$callback->field => []] + $attempt,
                default => $attempt,
            };
            try {
                $results[] = $app->finishInstall($query, $saved);
            } catch (FlintException $e) {
                check($e->unanswered === ($kind === 'lost'), 'Only a lost exchange has no answer');
                $results[] = $failure($e);
            }
        }
        output(compact('starts', 'results'));
        return;
    }
    if (isset($input->overrides)) {
        $app = $partner();
        $install = ['merchant_id' => 'mer_a', 'mode' => 'test'];
        try {
            $app->merchant($install);
            throw new RuntimeException('Missing sandbox accepted');
        } catch (FlintException $e) {
            check($e->errorCode === 'invalid_input', 'Missing sandbox');
        }
        $client = $app->merchant($install + ['sandbox_id' => 'test_a'])->with(timeoutMs: 5000);
        foreach ([...$input->overrides, (object) ['merchantId' => null]] as $options) {
            if (isset($options->headers)) {
                $options->headers = (array) $options->headers;
            }
            try {
                $client->with(...(array) $options);
                throw new RuntimeException('Changed merchant context');
            } catch (FlintException $e) {
                check($failure($e) === ['invalid_input', 'not_applied', 'none'], 'Override');
            }
        }
        output(true);
        return;
    }
    foreach ($input->calls as $call) {
        $clock = $input->epoch + ($call->at ?? 0);
        $merchant = $call->merchant ?? 'a';
        try {
            if (in_array($source, ['workload', 'throws', 'junk'], true)) {
                $client = $cloud ??= new Client(WorkloadIdentity::token('wid_1', $platform, baseUrl: $input->baseUrl), $input->baseUrl);
            } else {
                $app ??= $partner();
                $client = $app->merchant(['merchant_id' => "mer_$merchant", 'mode' => $call->mode ?? 'test', 'sandbox_id' => "test_$merchant"]);
            }
            $result = $client->with(maxRetries: ($call->reply ?? null) === 'drop' ? 0 : 2, headers: ['X-Extra' => 'preserved'])
                ->orders->pay("ord_$merchant", ['action' => 'pay'], idempotencyKey: 'pay:fixture');
            check($result->response()->replayed === (($call->reply ?? '') === 'replay'), 'Replay');
            $results[] = 'ok';
        } catch (FlintException $e) {
            $results[] = $failure($e);
            check($e->idempotencyKey === (isset($call->token) ? 'pay:fixture' : null), 'Only sent payments carry the key');
            check(isset($call->token) || !$e->unanswered, 'An unsent payment cannot be unanswered');
            if (($input->grants[0] ?? null) === 401) {
                check($e->getMessage() === 'Flint sign-in failed. The client assertion has expired.', 'OAuth description');
                check($e->status === 401 && $e->requestId === $input->requestId && $e->error->error === 'invalid_client', 'OAuth details');
                check($e->headers['x-request-id'] === $input->requestId, 'OAuth headers');
            }
        }
    }
    output($results);
}

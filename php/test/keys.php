<?php

declare(strict_types=1);

require __DIR__ . '/bootstrap.php';

$input = input();
$client = new Flint\Client('test-fixture', $input->baseUrl, maxRetries: 0);
foreach ($input->cases as $case) {
    $key = isset($case->utf16) ? "\xed\xa0\x80" : $case->key;
    try {
        $refund = $client->refunds->create(['refund_type' => 'full', 'order_id' => 'ord_fixture'], idempotencyKey: $key);
        check(!isset($case->error) && $refund->response()->idempotencyKey === $key, $case->name);
    } catch (Flint\FlintException $e) {
        check($e->errorCode === $case->error && $e->outcome === 'not_applied' && str_contains($e->getMessage(), 'rawurlencode')
            && str_contains($e->getMessage(), 'printable ASCII'), $case->name);
    }
}
output(count($input->cases));

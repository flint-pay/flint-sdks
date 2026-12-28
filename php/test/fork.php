<?php

declare(strict_types=1);

namespace Flint\Http;

use Flint\Client;

require __DIR__ . '/bootstrap.php';

// Simulate a runtime (such as Swoole) that can fork without exposing pcntl
// to the transport. The test itself still uses the real OS fork.
function function_exists(string $name): bool
{
    global $config;
    return !($config->pool && in_array($name, ['pcntl_fork', 'pcntl_rfork'])) && \function_exists($name);
}

$config = input();
$client = new Client('fixture', $config->baseUrl, maxRetries: 0, timeoutMs: 1500);
$read = static function (int $n) use ($client): void {
    $order = $client->orders->get("ord_$n");
    check($order->order_id === "ord_$n" && $order->pricing_amounts->total_money->amount === $n * 100,
        "Requested ord_$n but got $order->order_id");
};

$read(0);
$read(0);
for ($round = 0; $round < $config->rounds; $round++) {
    $children = [];
    for ($i = 0; $i < 4; $i++) {
        $pid = pcntl_fork();
        check($pid !== -1, 'Could not fork');
        if (!$pid) {
            for ($j = 0; $j < 10; $j++) {
                $read(1 + 40 * $round + 10 * $i + $j);
            }
            $client->customers->create();
            exit(0);
        }
        $children[] = $pid;
    }
    $ok = true;
    foreach ($children as $pid) {
        pcntl_waitpid($pid, $status);
        if (!pcntl_wifexited($status) || pcntl_wexitstatus($status) !== 0) {
            $ok = false;
        }
    }
    check($ok, 'A child failed to read its own order');
    $read(0);
    $read(0);
}
output(true);

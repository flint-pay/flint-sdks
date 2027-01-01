<?php

declare(strict_types=1);

namespace Flint\Core;

use Flint\{Client, Http};

require __DIR__ . '/bootstrap.php';

function microtime(bool $float): float { return 1700000000.0; }
function hrtime(bool $number): int { return $GLOBALS['elapsed'] * 1_000_000; }
function usleep(int $us): void { $GLOBALS['elapsed'] += intdiv($us, 1000); }
function random_int(int $min, int $max): int
{
    return $min + (int) floor($GLOBALS['case']->random * ($max - $min + 1));
}

$waits = [];
foreach (input() as $case) {
    $elapsed = $calls = 0;
    $client = new Client('fixture', deadlineMs: $case->remaining ?? 60000, transport: static function () use ($case, &$calls) {
        return ++$calls === 1 ? new Http\Response(503, (array) $case->headers) : new Http\Response(200, [], '{"data":{}}');
    });
    $client->orders->get('ord_fixture');
    check($calls === 2, 'Missing retry');
    $waits[] = $elapsed;
}
output($waits);

<?php

declare(strict_types=1);

use Flint\Http\{Curl, Request};

require __DIR__ . '/bootstrap.php';

$base = input()->baseUrl;
$curl = new Curl();
$read = static fn (string $path) => $curl->send(new Request('GET', $base . $path, [], null, 1000));

check($read('/warm')->text() === 'warm', 'Open a reusable connection');
// A coroutine can start another transfer while the first still awaits its body.
$pending = $read('/pending');
check($read('/second')->text() === 'second', 'Overlapping transfer');
check($read('/release')->text() === 'release', 'Reuse the second idle handle');
check($pending->text() === 'pending', 'Finish the original transfer');
output(true);

<?php

declare(strict_types=1);

require __DIR__ . '/bootstrap.php';

$config = input();
$cancelled = false;
$client = (new Flint\Client('fixture', $config->baseUrl, timeoutMs: 300, maxRetries: 0))
    ->with(signal: static function () use (&$cancelled) { return $cancelled; });
$events = $client->webhookEvents->stream();
check($events->response()->status === 200, 'Handshake');
try {
    foreach ($events as $event) {
        if ($config->cancel ?? false) {
            $cancelled = true;
            continue;
        }
        output($event->data->first);
        break;
    }
} catch (Flint\FlintException $e) {
    output($e->errorCode);
}

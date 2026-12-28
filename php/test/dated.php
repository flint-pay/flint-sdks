<?php

declare(strict_types=1);

require __DIR__ . '/bootstrap.php';

$input = input();
require $input->dir . '/autoload.php';
$client = $input->name . '\\Client';
$response = $input->name . '\\Http\\Response';
$dated = new $client('fixture', transport: static fn () => new $response(200, [], '{"data":{"order_id":"ord_1"}}'));
$order = $dated->orders->get('ord_1');
check($order->order_id === 'ord_1' && !$order instanceof Flint\FlintObject, 'Dated namespace');
check(Flint\Client::API_VERSION === $dated::API_VERSION, 'Default namespace');
output($dated::API_VERSION);

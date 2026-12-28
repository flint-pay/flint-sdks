<?php

declare(strict_types=1);

function consume(mixed $value): void {}
function invalid(Flint\Client $client): void
{
    $client->orders->create(['line_items' => [], 'custmer_id' => 'x']); // expect flint.unknownParam customer_id
    $client->orders->list(params: ['page_siz' => 4]); // expect flint.unknownParam page_size
    $client->orders->create(['line_items' => [[ // expect flint.unknownParam line_items[].quantitty
        'type' => 'custom', 'name' => 'Coffee', 'quantitty' => 2,
        'unit_price_money' => ['amount' => 500, 'currency' => 'USD'],
        'fulfillment' => ['requirement' => 'none'],
    ]]]);
    $client->orders->pay('ord_fixture', ['action' => 'pay']); // expect arguments.count
    $client->orders->pay('ord_fixture', ['action' => 'buy'], 'key'); // expect argument.type
    $client->orders->list(['status' => ['ready']]); // expect argument.type
    $client->orders->list(['page_size' => null]); // expect argument.type
    $client->orders->list(idempotencyKey: 'forbidden'); // expect argument.unknown
    $client->orders->create(['line_items' => 'invalid']); // expect argument.type
    $order = $client->orders->get('ord_fixture');
    consume($order->ordr_id); // expect property.notFound
    echo $order->active_payment_attempt->status; // expect property.nonObject
    $order->order_id = 'other'; // expect assign.propertyReadOnly
}

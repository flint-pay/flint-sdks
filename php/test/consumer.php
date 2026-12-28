<?php

declare(strict_types=1);

use Flint\{Client, FlintException, Model\Order};

function charge(Client $flint, string $cart, string $token): void
{
    $order = $flint->orders->create([
        'line_items' => [[
            'type' => 'custom', 'quantity' => 2, 'name' => 'Coffee',
            'unit_price_money' => ['amount' => 2500, 'currency' => 'USD'],
            'fulfillment' => ['requirement' => 'none'],
        ]],
    ], idempotencyKey: "order:$cart");
    try {
        $paid = $flint->orders->pay($order->order_id, [
            'action' => 'pay',
            'expected_outstanding_money' => $order->pricing_amounts->total_money->toArray(),
            'payment_source' => ['credential_type' => 'stripe_confirmation_token', 'stripe' => ['confirmation_token' => $token]],
        ], idempotencyKey: "pay:$cart");
        echo $paid->order_payment_attempt?->status;
        echo $paid->response()->requestId;
    } catch (FlintException $e) {
        if ($e->unanswered) {
            echo $e->headers['retry-after'] ?? '';
        }
        if ($e->outcome === 'unknown') {
            echo $e->idempotencyKey;
        }
        throw $e;
    }
    foreach ($flint->with(mode: 'test')->orders->list(['status' => ['open']]) as $item) {
        echo $item->order_id;
    }
    $firstPage = $flint->orders->list();
    echo $firstPage->data[0]->order_id;
    echo $flint->paymentIntents->create([], idempotencyKey: 'intent')->payment_intent_id;
    $refund = $flint->refunds->create(['refund_type' => 'full', 'order_id' => $order->order_id], idempotencyKey: "refund:$cart");
    echo $refund->amount_money->amount;
    if ($order->status === 'future_value') {
        echo $order->order_id;
    }
    $flint->sandboxes->create(['name' => 'Testing', 'issue_test_key' => false]);
}

function receive(Client $client, object $request): void
{
    $event = $client->webhooks->verify($request, endpointId: 'whep_fixture');
    if ($event->event_type === 'order.paid' && $event->data->object instanceof Order) {
        echo $event->data->object->order_id;
    }
}

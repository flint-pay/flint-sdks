<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Order $order The order after the payment request. Send its `version` as `expected_version` in your next change to the order.
 * @property-read \Flint\Model\OrderPaymentAttempt|null $order_payment_attempt The payment attempt for this request. Read its `status` and `pending_actions` to decide what to do next.
 */
class PayOrderResult extends \Flint\FlintObject
{
    protected const FIELDS = ['order', 'order_payment_attempt'];
    protected const TYPES = [
        'order' => \Flint\Model\Order::class,
        'order_payment_attempt' => \Flint\Model\OrderPaymentAttempt::class,
    ] + parent::TYPES;
}

<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Order $order The order after the cancellation. Send its `version` as `expected_version` in your next change to the order.
 * @property-read \Flint\Model\OrderPaymentAttempt|null $order_payment_attempt The payment attempt after the cancellation request. Read its `status` for the outcome.
 */
class CancelOrderPaymentAttemptResult extends \Flint\FlintObject
{
    protected const FIELDS = ['order', 'order_payment_attempt'];
    protected const TYPES = [
        'order' => \Flint\Model\Order::class,
        'order_payment_attempt' => \Flint\Model\OrderPaymentAttempt::class,
    ] + parent::TYPES;
}

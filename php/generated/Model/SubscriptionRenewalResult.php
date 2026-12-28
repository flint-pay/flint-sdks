<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Order $order The renewal order the attempt charged.
 * @property-read \Flint\Model\OrderPaymentAttempt $order_payment_attempt The payment attempt that charged the renewal order, including when the payment was declined. Read `last_payment_error` on it for a failed payment.
 * @property-read \Flint\Model\Subscription $subscription The subscription after the renewal attempt.
 */
class SubscriptionRenewalResult extends \Flint\FlintObject
{
    protected const FIELDS = ['order', 'order_payment_attempt', 'subscription'];
    protected const TYPES = [
        'order' => \Flint\Model\Order::class,
        'order_payment_attempt' => \Flint\Model\OrderPaymentAttempt::class,
        'subscription' => \Flint\Model\Subscription::class,
    ] + parent::TYPES;
}

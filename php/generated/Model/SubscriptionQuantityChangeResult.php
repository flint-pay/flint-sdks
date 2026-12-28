<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'prorated_now'|'next_renewal'|'period_end'|string $billing_starts The resolved billing timing for this quantity change.
 * @property-read \Flint\Model\Order|null $order The proration order, including a closed unpaid order on decline. Null when billing_starts is next_renewal or period_end, or the net charge is zero.
 * @property-read \Flint\Model\OrderPaymentAttempt|null $order_payment_attempt The payment attempt, including declines. Null when billing_starts is next_renewal or period_end, or the net charge is zero.
 * @property-read \Flint\Model\Subscription $subscription The updated subscription, or the unchanged subscription when payment fails.
 */
class SubscriptionQuantityChangeResult extends \Flint\FlintObject
{
    protected const FIELDS = ['billing_starts', 'order', 'order_payment_attempt', 'subscription'];
    protected const TYPES = [
        'order' => \Flint\Model\Order::class,
        'order_payment_attempt' => \Flint\Model\OrderPaymentAttempt::class,
        'subscription' => \Flint\Model\Subscription::class,
    ] + parent::TYPES;
}

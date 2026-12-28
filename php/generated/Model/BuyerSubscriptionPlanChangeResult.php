<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'now'|'next_renewal'|'period_end'|'prorated_now'|string $billing_starts The resolved billing timing for this plan change.
 * @property-read \Flint\Model\BuyerOrder|null $order The new period or proration order when billing_starts is now or prorated_now, including a closed unpaid order when payment fails. Null when billing_starts is next_renewal or period_end, or a prorated_now net charge is zero.
 * @property-read \Flint\Model\BuyerOrderPaymentAttempt|null $order_payment_attempt The recorded payment attempt when billing_starts is now or prorated_now, including declines. Null when billing_starts is next_renewal or period_end, or a prorated_now net charge is zero.
 * @property-read \Flint\Model\BuyerSubscription $subscription The subscription after this request, including any scheduled plan change, or the unchanged subscription when payment fails.
 */
class BuyerSubscriptionPlanChangeResult extends \Flint\FlintObject
{
    protected const FIELDS = ['billing_starts', 'order', 'order_payment_attempt', 'subscription'];
    protected const TYPES = [
        'order' => \Flint\Model\BuyerOrder::class,
        'order_payment_attempt' => \Flint\Model\BuyerOrderPaymentAttempt::class,
        'subscription' => \Flint\Model\BuyerSubscription::class,
    ] + parent::TYPES;
}

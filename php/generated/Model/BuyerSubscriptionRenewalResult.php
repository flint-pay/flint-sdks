<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\BuyerOrder $order The renewal order the attempt charged.
 * @property-read \Flint\Model\BuyerOrderPaymentAttempt $order_payment_attempt The payment attempt that charged the renewal order, including when the payment was declined. Read `last_payment_error` on it for a failed payment.
 * @property-read \Flint\Model\BuyerSubscription $subscription The subscription after the renewal attempt.
 */
class BuyerSubscriptionRenewalResult extends \Flint\FlintObject
{
    protected const FIELDS = ['order', 'order_payment_attempt', 'subscription'];
    protected const TYPES = [
        'order' => \Flint\Model\BuyerOrder::class,
        'order_payment_attempt' => \Flint\Model\BuyerOrderPaymentAttempt::class,
        'subscription' => \Flint\Model\BuyerSubscription::class,
    ] + parent::TYPES;
}

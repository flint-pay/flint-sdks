<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\SubscriptionIntervalOption> $billing_interval_options Billing intervals the offer lists for the line. On a subscribed line they are the options frozen when the buyer signed up.
 * @property-read \Flint\Model\OrderLineSubscriptionOfferDiscount|null $discount The recurring discount the offer's promotion gives on every charge. Omitted when the offer has no promotion or its discount can't be shown in the order's currency.
 * @property-read string $name Name of the offer. On a subscribed line it is the name frozen when the buyer signed up.
 * @property-read string $subscription_offer_id ID of the subscription offer. On a one-time line it is the active offer that covers the line's variant, which you can send as `subscription_offer_id` to sign the buyer up. On a subscribed line it is the offer the buyer chose.
 */
class OrderLineSubscriptionOfferSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['billing_interval_options', 'discount', 'name', 'subscription_offer_id'];
    protected const TYPES = [
        'billing_interval_options' => [\Flint\Model\SubscriptionIntervalOption::class],
        'discount' => \Flint\Model\OrderLineSubscriptionOfferDiscount::class,
    ] + parent::TYPES;
}

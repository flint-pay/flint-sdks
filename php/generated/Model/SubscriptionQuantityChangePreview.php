<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'prorated_now'|string $billing_starts When this quantity change is billed.
 * @property-read \Flint\Model\Money|null $credit_adjustment_money Credit for unused paid subscription time applied to this estimate. Null when there is no paid period to credit.
 * @property-read int $deliveries_per_period Deliveries paid for by one billing period, from 1 to 24. One when no separate delivery cadence is set. Prices of lines that ship are per delivery.
 * @property-read 'daily'|'weekly'|'monthly'|'yearly'|null|string|null $delivery_interval Delivery cadence frozen from the plan. Null when no separate delivery cadence is set; one delivery is made per billing period.
 * @property-read int|null $delivery_interval_count Number of delivery intervals between deliveries. Null when no separate delivery cadence is set.
 * @property-read string|null $effective_at When the quantities are expected to take effect. Null when no billing time is available.
 * @property-read 'daily'|'weekly'|'monthly'|'yearly'|string $interval The subscription billing interval after the quantity change.
 * @property-read int $interval_count The number of interval units in each billing period.
 * @property-read 'quantity_change'|string $mode The kind of subscription pricing estimate.
 * @property-read \Flint\Model\Money $recurring_subtotal_money The full-period recurring item subtotal after the quantity change, before discounts, tax, or shipping.
 * @property-read \Flint\Model\SubscriptionRenewalEstimate $renewal Estimated charge for this quantity change, including proration, unused-time credit, discounts, and tax.
 * @property-read string $subscription_id The subscription whose quantities were estimated.
 */
class SubscriptionQuantityChangePreview extends \Flint\FlintObject
{
    protected const FIELDS = ['billing_starts', 'credit_adjustment_money', 'deliveries_per_period', 'delivery_interval', 'delivery_interval_count', 'effective_at', 'interval', 'interval_count', 'mode', 'recurring_subtotal_money', 'renewal', 'subscription_id'];
    protected const TYPES = [
        'credit_adjustment_money' => \Flint\Model\Money::class,
        'recurring_subtotal_money' => \Flint\Model\Money::class,
        'renewal' => \Flint\Model\SubscriptionRenewalEstimate::class,
    ] + parent::TYPES;
}

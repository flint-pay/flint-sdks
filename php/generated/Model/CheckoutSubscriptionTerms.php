<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'daily'|'weekly'|'monthly'|'yearly'|string $billing_interval Unit of the billing period this checkout currently charges on. It starts as the interval chosen when the checkout session was created, or the plan's default when none was chosen, and changes when the buyer picks another option. Read with `billing_interval_count`.
 * @property-read int $billing_interval_count Number of billing intervals between recurring charges.
 * @property-read list<\Flint\Model\SubscriptionIntervalOption> $billing_interval_options Billing intervals the buyer can choose from, frozen from the plan when the session was created.
 * @property-read int|null $contract_term_months The term agreed with the buyer, in months, when configured. Flint records it on the subscription and does not stop the buyer from canceling earlier.
 * @property-read int $deliveries_per_period Deliveries paid for by one billing period, from 1 to 24. One when no separate delivery cadence is set. Prices of lines that ship are per delivery.
 * @property-read 'daily'|'weekly'|'monthly'|'yearly'|null|string|null $delivery_interval Delivery cadence frozen from the plan. Null when no separate delivery cadence is set; one delivery is made per billing period.
 * @property-read int|null $delivery_interval_count Number of delivery intervals between deliveries. Null when no separate delivery cadence is set.
 * @property-read bool $delivery_required Whether any line in the subscription plan's frozen checkout terms requires delivery. Available before delivery selection. One-time order lines do not affect this value.
 * @property-read \Flint\Model\Money|null $early_termination_fee_money The fee agreed for canceling before the recorded term ends, when configured. Flint records it on the subscription but never charges it.
 * @property-read \Flint\Model\SubscriptionEndAfterCycles|null $end_after The automatic end condition frozen with the order. Omitted for subscriptions with no automatic end.
 * @property-read \Flint\Model\SubscriptionGiftRecipient|null $gift_recipient Who receives the gift. The subscription this checkout starts gets it, and the buyer stays the purchaser. Null when the buyer hasn't named one.
 * @property-read bool $gifts_enabled Whether the buyer can name a gift recipient, frozen from the plan's gifts_enabled when the session was created.
 * @property-read list<\Flint\Model\CheckoutSubscriptionTermsLineItemsItem> $line_items Identified frozen plan lines with buyer quantity permissions and bounds.
 * @property-read string $plan_name Plan name shown to the buyer.
 * @property-read list<\Flint\Model\CheckoutSubscriptionPricePhase> $recurring_price_phases Ordered recurring merchandise prices from the first paid billing period, after any trial, with frozen signup promotions applied. Each finite phase is followed by the next phase; the final phase has a null billing_period_count. The subscription’s end_after condition can end any phase. Tax and shipping are additional. Always contains at least one phase.
 * @property-read \Flint\Model\CheckoutSubscriptionRecurringShipping|null $recurring_shipping Shipping that renews with each charge, for the delivery method the buyer chose. Omitted when no delivery method applies to the plan's lines.
 * @property-read \Flint\Model\Money $recurring_total_money Charge for one billing period before tax and shipping, including prepaid deliveries and modifiers.
 * @property-read \Flint\Model\Money|null $setup_fee_money One-time fee charged with the first payment, when the plan has one.
 * @property-read string $subscription_plan_id Flint subscription plan ID the terms come from.
 * @property-read int|null $trial_period_days Days before the first recurring charge, when the plan has a trial.
 */
class CheckoutSubscriptionTerms extends \Flint\FlintObject
{
    protected const FIELDS = ['billing_interval', 'billing_interval_count', 'billing_interval_options', 'contract_term_months', 'deliveries_per_period', 'delivery_interval', 'delivery_interval_count', 'delivery_required', 'early_termination_fee_money', 'end_after', 'gift_recipient', 'gifts_enabled', 'line_items', 'plan_name', 'recurring_price_phases', 'recurring_shipping', 'recurring_total_money', 'setup_fee_money', 'subscription_plan_id', 'trial_period_days'];
    protected const TYPES = [
        'billing_interval_options' => [\Flint\Model\SubscriptionIntervalOption::class],
        'early_termination_fee_money' => \Flint\Model\Money::class,
        'end_after' => \Flint\Model\SubscriptionEndAfterCycles::class,
        'gift_recipient' => \Flint\Model\SubscriptionGiftRecipient::class,
        'line_items' => [\Flint\Model\CheckoutSubscriptionTermsLineItemsItem::class],
        'recurring_price_phases' => [\Flint\Model\CheckoutSubscriptionPricePhase::class],
        'recurring_shipping' => \Flint\Model\CheckoutSubscriptionRecurringShipping::class,
        'recurring_total_money' => \Flint\Model\Money::class,
        'setup_fee_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

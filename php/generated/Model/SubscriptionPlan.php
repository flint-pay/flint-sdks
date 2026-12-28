<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'daily'|'weekly'|'monthly'|'yearly'|string $billing_interval Unit of the plan's default billing period. Read with `billing_interval_count`: monthly with a count of 3 bills every three months. A new subscription starts on the pair the buyer chose from `billing_interval_options`, or on this one when they chose none.
 * @property-read int $billing_interval_count Number of `billing_interval` units between charges on the plan's default pair.
 * @property-read list<\Flint\Model\SubscriptionIntervalOption> $billing_interval_options Offered billing interval and count pairs, including the plan's default pair. Prices of lines that ship are per delivery. Each option charges for all deliveries in its period. Use separate plans or promotions for different prices per interval.
 * @property-read int|null $contract_term_months A commitment period you agree with the buyer, 1 to 120 months. Flint shows it at checkout and records it on each new subscription (contract_start_at, contract_end_at). Flint does not stop the buyer from canceling earlier.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string $currency ISO 4217 currency code.
 * @property-read 'daily'|'weekly'|'monthly'|'yearly'|null|string|null $delivery_interval Delivery cadence. Null when no separate delivery cadence is set; one delivery is made per billing period. Every billing option must be a whole multiple in the same unit family (days/weeks or months/years), with 1 to 24 deliveries per period. Existing subscriptions keep their frozen cadence.
 * @property-read int|null $delivery_interval_count Number of delivery intervals between deliveries. Null when no separate delivery cadence is set.
 * @property-read list<\Flint\Model\SubscriptionDeliveryMethodCounts> $delivery_method_subscription_counts How many of this plan's subscriptions use each delivery method, by status. Counts only subscriptions that are active, paused, or past due and have a delivery method.
 * @property-read bool $delivery_required Whether any line on the plan needs delivery, so each renewal ships or delivers items. Flint works it out from the lines and sets it; you can't send it.
 * @property-read string|null $description Description of the plan. Omitted when none is set.
 * @property-read \Flint\Model\Money|null $early_termination_fee_money A fee you agree the buyer owes for canceling before the contract term ends. Flint shows it at checkout and records it on each new subscription, but never charges it. To collect it, charge the buyer yourself, for example with an order on their saved payment method. Requires contract_term_months.
 * @property-read \Flint\Model\SubscriptionEndAfterCycles|null $end_after Default automatic end for new subscriptions. Counts charged billing cycles, from 1 to 1200. Send null for no automatic end. Existing subscriptions keep their recorded condition. Null when no default automatic end is set.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read bool $gifts_enabled Whether checkout buyers can name a gift recipient. Checkout sessions freeze it when they are created. Defaults to false. You can set gift_recipient on a subscription through the API either way.
 * @property-read list<\Flint\Model\ImageAttachment> $images Images of the plan in display order. The first image is the plan's primary image.
 * @property-read \Flint\Model\InventoryRoutingSource|null $inventory_routing_source Where tracked demand from this plan is routed. New subscriptions and payment links for the plan copy it. Absent when the plan has no stored source, including when its demand uses the implicit single-Location fallback.
 * @property-read list<\Flint\Model\SubscriptionPlanLineItemBundle|\Flint\Model\SubscriptionPlanLineItemCustom|\Flint\Model\SubscriptionPlanLineItemVariant>|null $line_items The lines a subscription on this plan bills each period, in the order you set them. Flint copied each catalog line's details from the catalog when it added the line.
 * @property-read string $merchant_id ID of the merchant this resource belongs to.
 * @property-read array<string, string>|null $metadata Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 * @property-read string $name Name of the plan. Buyers see it at checkout and on their subscription.
 * @property-read list<\Flint\Model\SubscriptionPlanChangeOption> $plan_change_options Plans subscribers may switch to, in display order, with the billing timing for each target. Empty means plan changes are off. Omission on PATCH keeps the options; an array replaces them and requires expected_version. Send [] to clear. Null is invalid.
 * @property-read \Flint\Model\Money|null $setup_fee_money One-time fee charged with the first payment of a new subscription, except one that continues an imported paid period. Omitted when the plan has no setup fee.
 * @property-read 'active'|'inactive'|'archived'|string $status Active plans accept new signups. Inactive plans refuse new signups with ACTION_NOT_ALLOWED while existing subscriptions keep renewing. Archived plans are read-only and their status is set only by DELETE /v1/subscription-plans/{subscription_plan_id}.
 * @property-read list<string> $subscription_delivery_method_ids IDs of the delivery methods a subscriber can choose for this plan's lines that ship. When empty, the delivery methods in your checkout settings apply.
 * @property-read string $subscription_plan_id Unique identifier for this subscription plan, prefixed `plan_`.
 * @property-read int|null $trial_period_days Days of free trial before the first recurring charge. Omitted or 0 when the plan has no trial.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 */
class SubscriptionPlan extends \Flint\FlintObject
{
    protected const FIELDS = ['billing_interval', 'billing_interval_count', 'billing_interval_options', 'contract_term_months', 'created_at', 'currency', 'delivery_interval', 'delivery_interval_count', 'delivery_method_subscription_counts', 'delivery_required', 'description', 'early_termination_fee_money', 'end_after', 'external_reference_id', 'gifts_enabled', 'images', 'inventory_routing_source', 'line_items', 'merchant_id', 'metadata', 'name', 'plan_change_options', 'setup_fee_money', 'status', 'subscription_delivery_method_ids', 'subscription_plan_id', 'trial_period_days', 'updated_at', 'version'];
    protected const TYPES = [
        'billing_interval_options' => [\Flint\Model\SubscriptionIntervalOption::class],
        'delivery_method_subscription_counts' => [\Flint\Model\SubscriptionDeliveryMethodCounts::class],
        'early_termination_fee_money' => \Flint\Model\Money::class,
        'end_after' => \Flint\Model\SubscriptionEndAfterCycles::class,
        'images' => [\Flint\Model\ImageAttachment::class],
        'inventory_routing_source' => \Flint\Model\InventoryRoutingSource::class,
        'line_items' => [['type' => ['bundle' => \Flint\Model\SubscriptionPlanLineItemBundle::class, 'custom' => \Flint\Model\SubscriptionPlanLineItemCustom::class, 'variant' => \Flint\Model\SubscriptionPlanLineItemVariant::class]]],
        'metadata' => ['*' => null],
        'plan_change_options' => [\Flint\Model\SubscriptionPlanChangeOption::class],
        'setup_fee_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

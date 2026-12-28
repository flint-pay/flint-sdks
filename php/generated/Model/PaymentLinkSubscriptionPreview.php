<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'daily'|'weekly'|'monthly'|'yearly'|string $billing_interval Unit of the billing period the plan charges on by default. Read with `billing_interval_count`.
 * @property-read int $billing_interval_count Number of billing intervals between recurring charges.
 * @property-read list<\Flint\Model\SubscriptionIntervalOption> $billing_interval_options Billing intervals the plan offers, which the buyer chooses among on the checkout this link opens. The same values as the subscription plan's `billing_interval_options`.
 * @property-read int|null $contract_term_months The term agreed with the buyer, in months, when configured. Flint records it on the subscription and does not stop the buyer from canceling earlier.
 * @property-read bool $delivery_required True when the plan has a line that ships or is delivered, so each renewal adds a shipping or delivery charge chosen at checkout. The amount is not known until the buyer enters an address and chooses a method.
 * @property-read \Flint\Model\Money|null $early_termination_fee_money The fee agreed for canceling before the recorded term ends, when configured. Flint records it on the subscription but never charges it.
 * @property-read list<\Flint\Model\PaymentLinkSubscriptionPreviewLineItemsItem> $line_items Identified plan lines with buyer quantity permissions and bounds. The checkout freezes the terms when it is created.
 * @property-read \Flint\Model\Image|null $plan_image Plan image shown to the buyer, when configured.
 * @property-read string $plan_name Plan name shown to the buyer.
 * @property-read \Flint\Model\Money $recurring_total_money Recurring total for one billing interval, including line quantities and resolved modifiers.
 * @property-read \Flint\Model\Money|null $setup_fee_money Setup fee added to the first amount due, when configured.
 * @property-read int|null $trial_period_days Number of trial days before the first recurring charge, when configured.
 */
class PaymentLinkSubscriptionPreview extends \Flint\FlintObject
{
    protected const FIELDS = ['billing_interval', 'billing_interval_count', 'billing_interval_options', 'contract_term_months', 'delivery_required', 'early_termination_fee_money', 'line_items', 'plan_image', 'plan_name', 'recurring_total_money', 'setup_fee_money', 'trial_period_days'];
    protected const TYPES = [
        'billing_interval_options' => [\Flint\Model\SubscriptionIntervalOption::class],
        'early_termination_fee_money' => \Flint\Model\Money::class,
        'line_items' => [\Flint\Model\PaymentLinkSubscriptionPreviewLineItemsItem::class],
        'plan_image' => \Flint\Model\Image::class,
        'recurring_total_money' => \Flint\Model\Money::class,
        'setup_fee_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

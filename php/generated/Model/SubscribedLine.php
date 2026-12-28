<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'daily'|'weekly'|'monthly'|'yearly'|string $billing_interval Unit of the billing period the line was bought on. Sent with `billing_interval_count`, the pair must be one of the offer's billing interval options.
 * @property-read int $billing_interval_count Number of billing_interval units between charges, from 1 to 365.
 * @property-read \Flint\Model\Money|null $recurring_amount_money Line amount for the first renewal, including modifiers and recurring discounts, before shipping and tax. Signup-only discounts are excluded.
 * @property-read string $subscription_offer_id ID of the subscription offer the line was bought under.
 */
class SubscribedLine extends \Flint\FlintObject
{
    protected const FIELDS = ['billing_interval', 'billing_interval_count', 'recurring_amount_money', 'subscription_offer_id'];
    protected const TYPES = [
        'recurring_amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

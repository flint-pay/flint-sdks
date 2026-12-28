<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\SubscriptionPreviewError> $errors Validation failures for the proposed subscription; [] when the inputs are valid and priceable.
 * @property-read \Flint\Model\SubscriptionChargeEstimate|null $first_charge The first Flint collection, priced as billing collects it: trial end without a setup fee, now for a setup fee (or the scheduled start), or imported-period end. With `prorate_first_period` and no setup fee, it's the prorated first period. `null` when validation prevents pricing.
 * @property-read \Flint\Model\SubscriptionChargeEstimate|null $first_period_charge The prorated first period, when billing collects it as its own order after a setup fee in `first_charge`. `null` when no proration was requested, when the prorated period is already included in `first_charge`, when the first paid start is on the anchor day so there is no prorated period, or when validation prevents pricing.
 * @property-read bool $is_valid Whether the inputs are valid and priceable. This does not mean the subscription is ready to pay.
 * @property-read 'create'|string $mode The kind of subscription preview.
 * @property-read \Flint\Model\SubscriptionChargeEstimate|null $recurring The first normal full-period collection, without setup fees. With `prorate_first_period`, it's cycle 2, billed at the end of the prorated period. `null` when validation prevents pricing.
 */
class SubscriptionCreatePreview extends \Flint\FlintObject
{
    protected const FIELDS = ['errors', 'first_charge', 'first_period_charge', 'is_valid', 'mode', 'recurring'];
    protected const TYPES = [
        'errors' => [\Flint\Model\SubscriptionPreviewError::class],
        'first_charge' => \Flint\Model\SubscriptionChargeEstimate::class,
        'first_period_charge' => \Flint\Model\SubscriptionChargeEstimate::class,
        'recurring' => \Flint\Model\SubscriptionChargeEstimate::class,
    ] + parent::TYPES;
}

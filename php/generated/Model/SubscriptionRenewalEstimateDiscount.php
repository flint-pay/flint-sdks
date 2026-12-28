<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $discount_money Amount the discount takes off the estimate.
 * @property-read string $name Customer-facing name of the discount, or its internal name when it has none.
 * @property-read string|null $promotion_id Promotion ID for a promotion discount. `null` when the discount is unused-time credit or proration, which have no promotion.
 * @property-read 'promotion'|'plan_change_credit'|'proration'|string $source What the discount comes from. Each value says what it means.
 */
class SubscriptionRenewalEstimateDiscount extends \Flint\FlintObject
{
    protected const FIELDS = ['discount_money', 'name', 'promotion_id', 'source'];
    protected const TYPES = [
        'discount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

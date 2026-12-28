<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\DeliveryPricingTierBand> $bands One to 25 contiguous bands in ascending order. The final band has no upper bound.
 * @property-read 'choice_group.fulfillment_quantity'|'choice_group.merchandise_subtotal_before_discounts'|'choice_group.merchandise_subtotal_after_line_item_discounts'|'order.merchandise_subtotal_before_discounts'|'order.merchandise_subtotal_after_line_item_discounts'|'caller.tier_key'|string $basis Value matched against the numeric tier bands. Money subtotal bases use minor currency units; caller.tier_key uses the nonnegative tier_key supplied when creating the checkout delivery quote.
 * @property-read 'gram'|'kilogram'|'ounce'|'pound'|string|null $unit Required only for choice_group.total_weight and forbidden for every other basis.
 */
class DeliveryTieredPricingStrategyQuantityOrMoney extends \Flint\FlintObject
{
    protected const FIELDS = ['bands', 'basis', 'unit'];
    protected const TYPES = [
        'bands' => [\Flint\Model\DeliveryPricingTierBand::class],
    ] + parent::TYPES;
}

<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\DeliveryCalculatedPricingStrategy|null $calculated Calculated pricing settings. Set only when `type` is `calculated`.
 * @property-read \Flint\Model\DeliveryExternalPricingStrategy|null $callback Rate callback pricing settings. Set only when `type` is `callback`.
 * @property-read \Flint\Model\DeliveryExternalPricingStrategy $caller_supplied Caller-supplied pricing settings. Set only when `type` is `caller_supplied`.
 * @property-read \Flint\Model\DeliveryFixedPricingStrategy|null $fixed Fixed pricing settings. Set only when `type` is `fixed`.
 * @property-read \Flint\Model\DeliveryRateTablePricingStrategy|null $rate_table Rate table pricing settings. Set only when `type` is `rate_table`.
 * @property-read \Flint\Model\DeliveryTieredPricingStrategyQuantityOrMoney|\Flint\Model\DeliveryTieredPricingStrategyWeight|null $tiered Tiered pricing settings. Set only when `type` is `tiered`.
 * @property-read 'caller_supplied' $type How the method sets its price. Set the property named by this value.
 */
class DeliveryPricingStrategyCallerSupplied extends \Flint\FlintObject
{
    protected const FIELDS = ['calculated', 'callback', 'caller_supplied', 'fixed', 'rate_table', 'tiered', 'type'];
    protected const TYPES = [
        'calculated' => \Flint\Model\DeliveryCalculatedPricingStrategy::class,
        'callback' => \Flint\Model\DeliveryExternalPricingStrategy::class,
        'caller_supplied' => \Flint\Model\DeliveryExternalPricingStrategy::class,
        'fixed' => \Flint\Model\DeliveryFixedPricingStrategy::class,
        'rate_table' => \Flint\Model\DeliveryRateTablePricingStrategy::class,
        'tiered' => ['basis' => ['caller.tier_key' => \Flint\Model\DeliveryTieredPricingStrategyQuantityOrMoney::class, 'choice_group.fulfillment_quantity' => \Flint\Model\DeliveryTieredPricingStrategyQuantityOrMoney::class, 'choice_group.merchandise_subtotal_after_line_item_discounts' => \Flint\Model\DeliveryTieredPricingStrategyQuantityOrMoney::class, 'choice_group.merchandise_subtotal_before_discounts' => \Flint\Model\DeliveryTieredPricingStrategyQuantityOrMoney::class, 'choice_group.total_weight' => \Flint\Model\DeliveryTieredPricingStrategyWeight::class, 'order.merchandise_subtotal_after_line_item_discounts' => \Flint\Model\DeliveryTieredPricingStrategyQuantityOrMoney::class, 'order.merchandise_subtotal_before_discounts' => \Flint\Model\DeliveryTieredPricingStrategyQuantityOrMoney::class]],
    ] + parent::TYPES;
}

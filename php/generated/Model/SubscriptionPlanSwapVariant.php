<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Image|null $image Primary image of the variant or its product. Omitted when there is none.
 * @property-read string $name Name of the variant, as the catalog shows it now: the product name, with the variant name when the variant has options.
 * @property-read string $product_id Identifier of the product the offered swap variant belongs to.
 * @property-read list<\Flint\Model\SelectedProductOption> $selected_options Option values that identify the variant, such as size and color.
 * @property-read string|null $sku SKU of the variant. Omitted when it has none.
 * @property-read \Flint\Model\Money $unit_price_money Current price of one unit of the variant, in the plan's currency. Flint leaves out a variant that has no price or is priced in another currency.
 * @property-read string $variant_id ID of the variant a subscriber can swap to.
 */
class SubscriptionPlanSwapVariant extends \Flint\FlintObject
{
    protected const FIELDS = ['image', 'name', 'product_id', 'selected_options', 'sku', 'unit_price_money', 'variant_id'];
    protected const TYPES = [
        'image' => \Flint\Model\Image::class,
        'selected_options' => [\Flint\Model\SelectedProductOption::class],
        'unit_price_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

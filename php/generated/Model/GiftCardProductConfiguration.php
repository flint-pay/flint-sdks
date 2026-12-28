<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\GiftCardCustomAmountBounds|null $custom_amount_bounds Minimum and maximum gift card values buyers can choose. Omit for a fixed denomination.
 * @property-read \Flint\Model\Money $face_value_money Gift card value issued for one unit of this variant, in the same currency as its unit price. Currency must be USD. Amount must be between 1 and 200000 minor units, inclusive.
 * @property-read 'face_value'|'discounted'|string $price_mode Whether the gift card is sold at its face value or at a discounted price.
 */
class GiftCardProductConfiguration extends \Flint\FlintObject
{
    protected const FIELDS = ['custom_amount_bounds', 'face_value_money', 'price_mode'];
    protected const TYPES = [
        'custom_amount_bounds' => \Flint\Model\GiftCardCustomAmountBounds::class,
        'face_value_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

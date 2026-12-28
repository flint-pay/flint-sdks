<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $maximum_money Largest gift card value buyers can choose, in the face value currency. Currency must be USD. Amount must be between 1 and 200000 minor units, inclusive.
 * @property-read \Flint\Model\Money $minimum_money Smallest gift card value buyers can choose, in the face value currency. Currency must be USD. Amount must be between 1 and 200000 minor units, inclusive.
 */
class GiftCardCustomAmountBounds extends \Flint\FlintObject
{
    protected const FIELDS = ['maximum_money', 'minimum_money'];
    protected const TYPES = [
        'maximum_money' => \Flint\Model\Money::class,
        'minimum_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

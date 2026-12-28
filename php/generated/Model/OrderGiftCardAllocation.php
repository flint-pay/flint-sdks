<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money The amount this gift card covers.
 * @property-read string $gift_card_id ID of the gift card the amount is taken from.
 */
class OrderGiftCardAllocation extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'gift_card_id'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

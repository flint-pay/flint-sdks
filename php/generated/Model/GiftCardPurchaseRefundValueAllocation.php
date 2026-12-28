<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money The value allocated to the card.
 * @property-read string $gift_card_id ID of the gift card that received the value.
 * @property-read string $gift_card_load_id ID of the load that holds the value.
 */
class GiftCardPurchaseRefundValueAllocation extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'gift_card_id', 'gift_card_load_id'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $gift_card_id ID of the gift card that received the value.
 * @property-read string $gift_card_load_id ID of the load that holds the value.
 * @property-read \Flint\Model\Money $value_money The value restored to the card.
 */
class GiftCardPurchaseRefundRecoveryDestination extends \Flint\FlintObject
{
    protected const FIELDS = ['gift_card_id', 'gift_card_load_id', 'value_money'];
    protected const TYPES = [
        'value_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

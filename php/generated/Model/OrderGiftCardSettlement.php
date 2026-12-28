<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money The amount the redemption paid toward the order, not counting the tip.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string $gift_card_id ID of the gift card the redemption spent.
 * @property-read string $gift_card_redemption_id ID of the redemption that posted the spend.
 * @property-read string $last4 Last four characters of the code that paid. It stays the same if the gift card's code is later replaced.
 * @property-read \Flint\Model\Money $tip_money The part of the redemption that paid a tip.
 */
class OrderGiftCardSettlement extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'created_at', 'gift_card_id', 'gift_card_redemption_id', 'last4', 'tip_money'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'tip_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

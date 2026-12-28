<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money The amount reserved on the gift card for this attempt, in USD, including `tip_money`. It is taken from the card only if the attempt succeeds. A failed or canceled attempt releases it.
 * @property-read string $gift_card_id ID of the gift card redeemed.
 * @property-read string $gift_card_redemption_id ID of the redemption that holds this amount on the gift card.
 * @property-read string $last4 Last four characters of the card's current code.
 * @property-read \Flint\Model\Money $tip_money The part of `amount_money` that is a tip. Zero when the redemption carries no tip.
 */
class PaymentAttemptGiftCardRedemption extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'gift_card_id', 'gift_card_redemption_id', 'last4', 'tip_money'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'tip_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

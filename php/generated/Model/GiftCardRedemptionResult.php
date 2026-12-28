<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\GiftCard $gift_card The gift card after the command.
 * @property-read \Flint\Model\GiftCardRedemption $gift_card_redemption The redemption the command created or changed.
 * @property-read list<\Flint\Model\GiftCardTransaction> $gift_card_transactions The transactions the command posted to the card.
 */
class GiftCardRedemptionResult extends \Flint\FlintObject
{
    protected const FIELDS = ['gift_card', 'gift_card_redemption', 'gift_card_transactions'];
    protected const TYPES = [
        'gift_card' => \Flint\Model\GiftCard::class,
        'gift_card_redemption' => \Flint\Model\GiftCardRedemption::class,
        'gift_card_transactions' => [\Flint\Model\GiftCardTransaction::class],
    ] + parent::TYPES;
}

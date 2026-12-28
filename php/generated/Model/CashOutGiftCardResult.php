<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\GiftCard $gift_card The gift card after the cash-out.
 * @property-read list<\Flint\Model\GiftCardTransaction> $gift_card_transactions The transactions the cash-out posted to the card.
 */
class CashOutGiftCardResult extends \Flint\FlintObject
{
    protected const FIELDS = ['gift_card', 'gift_card_transactions'];
    protected const TYPES = [
        'gift_card' => \Flint\Model\GiftCard::class,
        'gift_card_transactions' => [\Flint\Model\GiftCardTransaction::class],
    ] + parent::TYPES;
}

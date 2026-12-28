<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $code The full current code. Omitted after the 24-hour recovery window or when this code has been replaced.
 * @property-read string|null $code_recovery_expires_at When recovery of this code expires. Omitted when the code cannot be recovered.
 * @property-read \Flint\Model\GiftCard $gift_card The gift card after the command.
 * @property-read \Flint\Model\GiftCardLoad|null $gift_card_load The load the command created.
 * @property-read \Flint\Model\GiftCardNotification|null $gift_card_notification The notification the command created because the request included `notification`. Omitted otherwise.
 * @property-read list<\Flint\Model\GiftCardTransaction> $gift_card_transactions The transactions the command posted to the card.
 */
class CreateGiftCardResult extends \Flint\FlintObject
{
    protected const FIELDS = ['code', 'code_recovery_expires_at', 'gift_card', 'gift_card_load', 'gift_card_notification', 'gift_card_transactions'];
    protected const TYPES = [
        'gift_card' => \Flint\Model\GiftCard::class,
        'gift_card_load' => \Flint\Model\GiftCardLoad::class,
        'gift_card_notification' => \Flint\Model\GiftCardNotification::class,
        'gift_card_transactions' => [\Flint\Model\GiftCardTransaction::class],
    ] + parent::TYPES;
}

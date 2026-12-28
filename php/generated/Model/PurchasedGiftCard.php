<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $gift_card_id ID of the gift card issued for the purchased unit.
 * @property-read string $last4 Last four characters of the card's current code.
 * @property-read string|null $original_gift_card_id ID of the card that this card replaces. Set when restoring reversed value needed a replacement card.
 * @property-read 'manual_recollection'|'processor_recollection'|string|null $restoration_reason What restored the reversed value onto a replacement card.
 * @property-read int $unit_ordinal Which unit of the line item's quantity this card was issued for, starting at 1.
 */
class PurchasedGiftCard extends \Flint\FlintObject
{
    protected const FIELDS = ['gift_card_id', 'last4', 'original_gift_card_id', 'restoration_reason', 'unit_ordinal'];
}

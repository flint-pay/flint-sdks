<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read 'honor_value'|string $disposition What the merchant decided about the card's value after the funding payment lost a dispute.
 * @property-read string $gift_card_funding_disposition_id ID of the funding disposition recorded for the lost dispute.
 * @property-read string $reason_message The note you gave when you created the disposition.
 */
class GiftCardFundingLossResolution extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'disposition', 'gift_card_funding_disposition_id', 'reason_message'];
}

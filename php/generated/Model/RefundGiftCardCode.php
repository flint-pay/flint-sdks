<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $code Code that redeems the new gift card. Only the create response and a replay of it within 24 hours carry codes, so store it securely.
 * @property-read string $gift_card_id ID of the gift card the code belongs to.
 */
class RefundGiftCardCode extends \Flint\FlintObject
{
    protected const FIELDS = ['code', 'gift_card_id'];

    /** @return array{code: string, gift_card_id: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}

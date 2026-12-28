<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money|null $face_value_money Buyer-selected face value within the gift card offer's limits. Currency must be USD. Amount must be between 1 and 200000 minor units, inclusive. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 * @property-read \Flint\Model\GiftCardPurchaseRecipient|null $recipient Who receives the gift card. `null` when no recipient was set.
 */
class GiftCardPurchaseInput extends \Flint\FlintObject
{
    protected const FIELDS = ['face_value_money', 'recipient'];
    protected const TYPES = [
        'face_value_money' => \Flint\Model\Money::class,
        'recipient' => \Flint\Model\GiftCardPurchaseRecipient::class,
    ] + parent::TYPES;
}

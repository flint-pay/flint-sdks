<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\GiftCardProductConfiguration $configuration The gift card offer's terms as they were when the line was added: price mode, face value, and any custom amount bounds.
 * @property-read \Flint\Model\Money $consideration_money Price paid per unit for this gift card purchase. Currency must be USD. Amount must be between 1 and 200000 minor units, inclusive.
 * @property-read \Flint\Model\Money $face_value_money Gift card value issued per unit for this purchase. Currency must be USD. Amount must be between 1 and 200000 minor units, inclusive.
 * @property-read \Flint\Model\GiftCardPurchaseRecipient|null $recipient Who receives the gift card. `null` when no recipient was set.
 * @property-read \Flint\Model\Money $reference_price_money Reference price per unit from the frozen gift card offer. Currency must be USD. Amount must be between 1 and 200000 minor units, inclusive.
 */
class GiftCardPurchaseSnapshot extends \Flint\FlintObject
{
    protected const FIELDS = ['configuration', 'consideration_money', 'face_value_money', 'recipient', 'reference_price_money'];
    protected const TYPES = [
        'configuration' => \Flint\Model\GiftCardProductConfiguration::class,
        'consideration_money' => \Flint\Model\Money::class,
        'face_value_money' => \Flint\Model\Money::class,
        'recipient' => \Flint\Model\GiftCardPurchaseRecipient::class,
        'reference_price_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

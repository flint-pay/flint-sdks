<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $available_money The card's available balance.
 * @property-read string $gift_card_id ID of the gift card selected for the order.
 * @property-read bool|null $is_frozen Frozen flag on retained selections recorded before lifecycle status was available. False leaves the card's lifecycle status unknown. Earlier selections omit both this flag and status.
 * @property-read string $last4 Last four characters of the code selected on the order. After replacement, these stay the same until the current code is applied again.
 * @property-read bool $requires_authorization Whether the card's current code must be applied again before the order can use it.
 * @property-read 'pending'|'active'|'frozen'|'closed'|null|string|null $status Where the card is in its lifecycle. Only an `active` card offers value: a `frozen` card, frozen by the merchant or by a dispute on a payment that funded it, and a `closed` card have an available_money of zero, though a frozen card's value stays on it. A reservation made before a freeze can still capture. Can be `frozen` when the selected card also needs its current code. Retained selections recorded before lifecycle status was available can omit this field. `null` when the card no longer belongs to the customer who applied it. Apply the card's current code again.
 */
class OrderGiftCardSelection extends \Flint\FlintObject
{
    protected const FIELDS = ['available_money', 'gift_card_id', 'is_frozen', 'last4', 'requires_authorization', 'status'];
    protected const TYPES = [
        'available_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

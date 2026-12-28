<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $available_money The balance minus reserved value. Check that the card is active before using this amount for a new redemption.
 * @property-read \Flint\Model\Money $balance_money The posted balance, including value reserved for redemptions in progress.
 * @property-read bool $can_remove Whether the buyer can remove the card from their account. True only for current saved access to a card the buyer does not own.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string $currency ISO 4217 currency code.
 * @property-read string $gift_card_id Unique identifier for this gift card, prefixed `gc_`.
 * @property-read string $last4 Last four characters of the card's current code. Letters are uppercase.
 * @property-read string|null $last_loaded_at RFC3339 timestamp. `null` when no value has been loaded onto the card.
 * @property-read string|null $last_redeemed_at RFC3339 timestamp. `null` when the card has never been redeemed.
 * @property-read string $merchant_id ID of the merchant this resource belongs to.
 * @property-read \Flint\Model\Money $reserved_money Value held for redemptions in progress. It isn't available to other payments until the redemption succeeds or is released.
 * @property-read 'pending'|'active'|'frozen'|'closed'|string $status Where the card is in its lifecycle. Only an `active` card can be spent.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 */
class BuyerGiftCard extends \Flint\FlintObject
{
    protected const FIELDS = ['available_money', 'balance_money', 'can_remove', 'created_at', 'currency', 'gift_card_id', 'last4', 'last_loaded_at', 'last_redeemed_at', 'merchant_id', 'reserved_money', 'status', 'updated_at', 'version'];
    protected const TYPES = [
        'available_money' => \Flint\Model\Money::class,
        'balance_money' => \Flint\Model\Money::class,
        'reserved_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

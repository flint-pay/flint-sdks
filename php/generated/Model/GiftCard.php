<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $available_money The balance minus reserved value. Check that the card is active before using this amount for a new redemption.
 * @property-read \Flint\Model\Money $balance_money The posted balance, including value reserved for redemptions in progress.
 * @property-read 'generated'|'imported'|string $code_source Origin of the current code: generated means Flint issued a random code; imported means the merchant supplied an existing code during import. Rotating the code resets this to generated.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read 'USD'|string $currency ISO 4217 currency code.
 * @property-read string|null $customer_id ID of the customer associated with the card. `null` when no customer is associated.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system. `null` when none is set.
 * @property-read string $gift_card_id Unique identifier for this gift card, prefixed `gc_`.
 * @property-read string|null $idempotency_key The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource.
 * @property-read string $last4 Last four characters of the card's current code. Letters are uppercase.
 * @property-read string|null $last_loaded_at RFC3339 timestamp. `null` when no value has been loaded onto the card.
 * @property-read string|null $last_redeemed_at RFC3339 timestamp. `null` when the card has never been redeemed.
 * @property-read string $merchant_id ID of the merchant this resource belongs to.
 * @property-read \Flint\Model\Money $reserved_money Value held for redemptions in progress. It isn't available to other payments until the redemption succeeds or is released.
 * @property-read list<\Flint\Model\GiftCardRestriction> $restrictions The restrictions that keep the card frozen. unfreeze is supported only when every restriction is merchant_freeze. A funding_dispute with dispute_status lost needs a gift card funding disposition.
 * @property-read 'pending'|'active'|'frozen'|'closed'|string $status Where the card is in its lifecycle. Only an `active` card can be spent.
 * @property-read list<'adjust_balance'|'cash_out'|'close'|'freeze'|'unfreeze'|string> $supported_actions Lifecycle actions accepted for the stored card state, independent of the caller's credentials. Empty when no action is available.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 */
class GiftCard extends \Flint\FlintObject
{
    protected const FIELDS = ['available_money', 'balance_money', 'code_source', 'created_at', 'currency', 'customer_id', 'external_reference_id', 'gift_card_id', 'idempotency_key', 'last4', 'last_loaded_at', 'last_redeemed_at', 'merchant_id', 'reserved_money', 'restrictions', 'status', 'supported_actions', 'updated_at', 'version'];
    protected const TYPES = [
        'available_money' => \Flint\Model\Money::class,
        'balance_money' => \Flint\Model\Money::class,
        'reserved_money' => \Flint\Model\Money::class,
        'restrictions' => [\Flint\Model\GiftCardRestriction::class],
    ] + parent::TYPES;
}

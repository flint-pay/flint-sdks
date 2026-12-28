<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at When the disposition was created.
 * @property-read 'honor_value'|string $disposition How Flint handles the lost funding. honor_value keeps the affected cards' unspent value spendable and removes the freeze this dispute placed on them.
 * @property-read \Flint\Model\Money $dispute_amount_money The whole disputed payment amount, which can include consideration for other purchases. It is separate from the original gift card consideration and honored face value.
 * @property-read string $dispute_id The lost dispute this disposition resolves.
 * @property-read string $gift_card_funding_disposition_id Stable identifier of the disposition.
 * @property-read list<string> $gift_card_ids Gift cards whose value this disposition honors, including replacement cards that received value from the disputed funding.
 * @property-read \Flint\Model\Money $honored_value_money Unspent value that stays spendable under this disposition, summed across the affected cards, including replacement cards that received value from the disputed funding.
 * @property-read string|null $idempotency_key The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource.
 * @property-read \Flint\Model\Money $original_gift_card_consideration_money What the buyer paid for the gift card value the disputed payment funded, summed across its funding loads.
 * @property-read string $payment_intent_id The disputed payment that funded the gift card value.
 * @property-read \Flint\Model\Money $preserved_reserved_value_money Part of honored_value_money that pending redemptions held when the disposition was created. It stays reserved for them.
 * @property-read string $reason_message Your reason for honoring the value, from the create request.
 */
class GiftCardFundingDisposition extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'disposition', 'dispute_amount_money', 'dispute_id', 'gift_card_funding_disposition_id', 'gift_card_ids', 'honored_value_money', 'idempotency_key', 'original_gift_card_consideration_money', 'payment_intent_id', 'preserved_reserved_value_money', 'reason_message'];
    protected const TYPES = [
        'dispute_amount_money' => \Flint\Model\Money::class,
        'honored_value_money' => \Flint\Model\Money::class,
        'original_gift_card_consideration_money' => \Flint\Model\Money::class,
        'preserved_reserved_value_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

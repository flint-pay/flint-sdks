<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money|null $consideration_money What the buyer paid for the value, separate from `value_money`. `null` when no payment amount is recorded.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read list<\Flint\Model\GiftCardFundingDispute> $funding_disputes Restrictions tied to original funding, including value restored to replacement cards. A win clears only its own restriction. A loss keeps spending restricted until you create a gift card funding disposition.
 * @property-read string $gift_card_id ID of the gift card the load added value to.
 * @property-read string $gift_card_load_id Unique identifier for this gift card load, prefixed `gcl_`.
 * @property-read string|null $idempotency_key The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource. Older records can return their key when the creating caller is unknown.
 * @property-read list<\Flint\Model\GiftCardPurchaseRefundValueHold>|null $purchase_refund_value_holds Pending original cash refunds holding unspent value on this descendant funding lot. Unknown provider outcomes retain these holds.
 * @property-read list<\Flint\Model\GiftCardPurchaseRefundAllocation> $purchase_refunds Cash refunds and manual payment reversals against this original funding load. Pending refunds reserve their value; confirmed success removes it, and confirmed failure releases the hold.
 * @property-read \Flint\Model\GiftCardPurchaseRestoration|null $purchase_restoration Set when the buyer paid again for value that reversing a gift card purchase had removed, and this load restored it. Names the original card and load, the purchase refund entry that removed the value, and the purchased unit. Omitted for other loads.
 * @property-read \Flint\Model\GiftCardRefundProvenance|null $refund_provenance Traces a load made by a refund back to its original funding. `null` when the load wasn't made by a refund.
 * @property-read \Flint\Model\Money|null $refund_transferred_money The part of this load's value that refunds of redemptions moved onto replacement gift cards. Omitted until a refund moves value.
 * @property-read \Flint\Model\Money $remaining_money The value from this load still on the card: not yet spent, reversed, or moved to a replacement card. It includes value held by a reserved redemption.
 * @property-read \Flint\Model\Money $reversed_money The value removed from this load by refunding or reversing the purchase that funded it. It goes down again when a purchase refund fails and the value is restored.
 * @property-read \Flint\Model\GiftCardFundingSourceAdjustment|\Flint\Model\GiftCardFundingSourceExternalPayment|\Flint\Model\GiftCardFundingSourceFlintManualPayment|\Flint\Model\GiftCardFundingSourceFlintPayment|\Flint\Model\GiftCardFundingSourceGiftCardPurchaseRefundRecovery|\Flint\Model\GiftCardFundingSourceGiftCardRefund|\Flint\Model\GiftCardFundingSourceImport|\Flint\Model\GiftCardFundingSourceStoreCredit $source Where the value came from, with your reference for it.
 * @property-read string|null $source_created_at RFC3339 timestamp. `null` when no source time was recorded.
 * @property-read \Flint\Model\Money $value_money The face value the load adds to the card.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 */
class GiftCardLoad extends \Flint\FlintObject
{
    protected const FIELDS = ['consideration_money', 'created_at', 'funding_disputes', 'gift_card_id', 'gift_card_load_id', 'idempotency_key', 'purchase_refund_value_holds', 'purchase_refunds', 'purchase_restoration', 'refund_provenance', 'refund_transferred_money', 'remaining_money', 'reversed_money', 'source', 'source_created_at', 'value_money', 'version'];
    protected const TYPES = [
        'consideration_money' => \Flint\Model\Money::class,
        'funding_disputes' => [\Flint\Model\GiftCardFundingDispute::class],
        'purchase_refund_value_holds' => [\Flint\Model\GiftCardPurchaseRefundValueHold::class],
        'purchase_refunds' => [\Flint\Model\GiftCardPurchaseRefundAllocation::class],
        'purchase_restoration' => \Flint\Model\GiftCardPurchaseRestoration::class,
        'refund_provenance' => \Flint\Model\GiftCardRefundProvenance::class,
        'refund_transferred_money' => \Flint\Model\Money::class,
        'remaining_money' => \Flint\Model\Money::class,
        'reversed_money' => \Flint\Model\Money::class,
        'source' => ['funding_source_type' => ['adjustment' => \Flint\Model\GiftCardFundingSourceAdjustment::class, 'external_payment' => \Flint\Model\GiftCardFundingSourceExternalPayment::class, 'flint_manual_payment' => \Flint\Model\GiftCardFundingSourceFlintManualPayment::class, 'flint_payment' => \Flint\Model\GiftCardFundingSourceFlintPayment::class, 'gift_card_purchase_refund_recovery' => \Flint\Model\GiftCardFundingSourceGiftCardPurchaseRefundRecovery::class, 'gift_card_refund' => \Flint\Model\GiftCardFundingSourceGiftCardRefund::class, 'import' => \Flint\Model\GiftCardFundingSourceImport::class, 'store_credit' => \Flint\Model\GiftCardFundingSourceStoreCredit::class]],
        'value_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

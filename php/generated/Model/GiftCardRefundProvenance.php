<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money|null $original_consideration_money What the buyer paid for the original funding load. It describes that load, never a new payment. `null` when no payment amount was recorded.
 * @property-read string $original_created_at When the original funding load was created. RFC3339 timestamp.
 * @property-read \Flint\Model\GiftCardRefundProvenanceOriginalSource $original_source Where the original funding value came from.
 * @property-read string|null $original_source_created_at When the original funding value was received, as recorded on that load. `null` when no source time was recorded.
 * @property-read string $refund_allocation_id ID of the refund tender allocation that created this load. Empty when a failed gift card purchase refund created it.
 * @property-read string $root_gift_card_id ID of the gift card that holds the original funding load. It stays the same through any number of replacement refunds.
 * @property-read string $root_gift_card_load_id ID of the original funding load. It stays the same through any number of replacement refunds.
 * @property-read string $source_gift_card_id ID of the gift card the refunded value came from.
 * @property-read string $source_gift_card_redemption_id ID of the redemption whose refund created this load. Empty when a failed gift card purchase refund created it.
 * @property-read string|null $source_purchase_refund_allocation_id ID of the gift card purchase refund allocation whose failure created this load. Present only then.
 * @property-read string|null $source_refund_id ID of the refund that includes the failed refund to a payment. Present when that failure caused Flint to restore value onto this load.
 */
class GiftCardRefundProvenance extends \Flint\FlintObject
{
    protected const FIELDS = ['original_consideration_money', 'original_created_at', 'original_source', 'original_source_created_at', 'refund_allocation_id', 'root_gift_card_id', 'root_gift_card_load_id', 'source_gift_card_id', 'source_gift_card_redemption_id', 'source_purchase_refund_allocation_id', 'source_refund_id'];
    protected const TYPES = [
        'original_consideration_money' => \Flint\Model\Money::class,
        'original_source' => \Flint\Model\GiftCardRefundProvenanceOriginalSource::class,
    ] + parent::TYPES;
}

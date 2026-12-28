<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'automatic'|'manual'|string $capture_mode Whether the redemption spends the value now or reserves it to capture later.
 * @property-read \Flint\Model\Money $captured_money The value captured from the card so far.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string|null $expires_at When an uncaptured manual reservation expires. `null` when `capture_mode` is `automatic`, which posts immediately.
 * @property-read string $gift_card_id ID of the gift card the value is spent from.
 * @property-read string $gift_card_redemption_id Unique identifier for this gift card redemption, prefixed `gcr_`.
 * @property-read string|null $idempotency_key The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource. Older records can return their key when the creating caller is unknown.
 * @property-read string|null $order_id ID of the Flint order the redemption pays for. `null` when `source_type` is `external`.
 * @property-read string|null $order_payment_attempt_id The order payment attempt the redemption belongs to. Set for source_type flint_order. `null` when `source_type` is `external`.
 * @property-read \Flint\Model\Money $refunded_money Total refunded against this redemption across all refunds. Each refund lists its share in `tender_allocations`.
 * @property-read \Flint\Model\Money $remaining_refundable_money Captured value available to refund to this redemption. Order redemption reads account for refunds and value reserved by exchanges or order edits. Zero while the redemption is reserved, canceled, or expired.
 * @property-read \Flint\Model\Money $requested_money The amount requested when the redemption was created.
 * @property-read \Flint\Model\Money $reserved_money The value held on the card for this redemption while it is reserved.
 * @property-read string|null $sale_reference Your reference for the sale the redemption pays for. Set for source_type external. `null` when `source_type` is `flint_order`.
 * @property-read 'external'|'flint_order'|string $source_type What the redemption pays for: a sale you record, or a Flint order's payment.
 * @property-read 'reserved'|'succeeded'|'canceled'|'expired'|string $status Where the redemption is in its lifecycle.
 * @property-read list<'capture'|'cancel'|string> $supported_actions Lifecycle actions accepted for the stored redemption, independent of the caller's credentials. capture is available only before expires_at; cancel remains available until the reservation is resolved. Reservations for Flint orders are resolved through their payment attempt and list no actions.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 */
class GiftCardRedemption extends \Flint\FlintObject
{
    protected const FIELDS = ['capture_mode', 'captured_money', 'created_at', 'expires_at', 'gift_card_id', 'gift_card_redemption_id', 'idempotency_key', 'order_id', 'order_payment_attempt_id', 'refunded_money', 'remaining_refundable_money', 'requested_money', 'reserved_money', 'sale_reference', 'source_type', 'status', 'supported_actions', 'updated_at', 'version'];
    protected const TYPES = [
        'captured_money' => \Flint\Model\Money::class,
        'refunded_money' => \Flint\Model\Money::class,
        'remaining_refundable_money' => \Flint\Model\Money::class,
        'requested_money' => \Flint\Model\Money::class,
        'reserved_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $consideration_money The part of the amount the buyer paid that this refund or reversal returns.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string|null $order_manual_reversal_id ID of the manual payment reversal. Set when this entry reverses a manual payment instead of refunding a payment.
 * @property-read string $purchase_refund_allocation_id ID of this entry in the load's purchase refunds.
 * @property-read \Flint\Model\GiftCardPurchaseRefundRecovery|null $recovery How the value was restored after the refund failed. `null` when no recovery happened.
 * @property-read string|null $refund_id ID of the refund. `null` when the entry reverses a manual payment, which has no refund.
 * @property-read 'pending'|'succeeded'|'failed'|string $status Whether the refund has succeeded, failed, or is still pending.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read list<\Flint\Model\GiftCardPurchaseRefundValueAllocation>|null $value_allocations Actual value lots reserved or reversed for this original cash refund. Omitted when all value remains on the original load.
 * @property-read \Flint\Model\Money $value_money The unspent face value this entry removes from the load.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 */
class GiftCardPurchaseRefundAllocation extends \Flint\FlintObject
{
    protected const FIELDS = ['consideration_money', 'created_at', 'order_manual_reversal_id', 'purchase_refund_allocation_id', 'recovery', 'refund_id', 'status', 'updated_at', 'value_allocations', 'value_money', 'version'];
    protected const TYPES = [
        'consideration_money' => \Flint\Model\Money::class,
        'recovery' => \Flint\Model\GiftCardPurchaseRefundRecovery::class,
        'value_allocations' => [\Flint\Model\GiftCardPurchaseRefundValueAllocation::class],
        'value_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\SignedMoney $amount_money The signed effect on available_money plus pending_money: positive for money in, negative for money out.
 * @property-read string|null $available_at When the entry becomes, or became, available. Absent while Flint hasn't verified the application fee that carries it.
 * @property-read string $created_at When Flint recorded the entry.
 * @property-read string|null $description Display text, not for matching.
 * @property-read string $occurred_at When the movement happened.
 * @property-read string $partner_app_id The partner app the entry belongs to.
 * @property-read string $platform_fee_balance_transaction_id Unique identifier for the balance transaction.
 * @property-read string|null $platform_fee_id The fee the entry concerns, when it concerns one.
 * @property-read string|null $platform_fee_payout_id The payout that carried the entry. Set once when a payout is prepared, and never changed.
 * @property-read list<string> $related_balance_transaction_ids Earlier entries this one is linked to. Empty when none.
 * @property-read \Flint\Model\ResourceReference|null $related_resource The Flint resource behind the entry, when it has one other than the fee.
 * @property-read 'pending'|'available'|string $status Whether the amount counts toward available_money yet.
 * @property-read 'platform_fee'|'reserve_hold'|'reserve_release'|'loss_coverage'|'loss_coverage_reversal'|'platform_fee_refund'|'platform_fee_refund_reversal'|'platform_fee_payout'|'platform_fee_payout_reversal'|'other'|string $type What the entry records. Can gain values; treat an unknown value as other.
 */
class PlatformFeeBalanceTransaction extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'available_at', 'created_at', 'description', 'occurred_at', 'partner_app_id', 'platform_fee_balance_transaction_id', 'platform_fee_id', 'platform_fee_payout_id', 'related_balance_transaction_ids', 'related_resource', 'status', 'type'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\SignedMoney::class,
        'related_resource' => \Flint\Model\ResourceReference::class,
    ] + parent::TYPES;
}

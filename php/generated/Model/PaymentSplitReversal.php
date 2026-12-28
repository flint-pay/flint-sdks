<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money The split's share taken back.
 * @property-read string $created_at When the reversal was recorded.
 * @property-read string $payment_split_reversal_id Unique identifier for the reversal.
 * @property-read 'refund'|'dispute'|'other'|string $reason Why Flint created the reversal.
 * @property-read \Flint\Model\Money $reinstated_money Funds returned to whoever funded the reversal, such as after a won dispute or failed refund.
 * @property-read \Flint\Model\Money $shortfall_money The part the collecting merchant covered.
 * @property-read \Flint\Model\ResourceReference $source The refund or dispute behind the reversal.
 * @property-read 'pending'|'succeeded'|'canceled'|string $status The reversal lifecycle status.
 * @property-read string|null $succeeded_at When the split's share was recovered. Present when succeeded.
 */
class PaymentSplitReversal extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'created_at', 'payment_split_reversal_id', 'reason', 'reinstated_money', 'shortfall_money', 'source', 'status', 'succeeded_at'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'reinstated_money' => \Flint\Model\Money::class,
        'shortfall_money' => \Flint\Model\Money::class,
        'source' => \Flint\Model\ResourceReference::class,
    ] + parent::TYPES;
}

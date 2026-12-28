<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money Amount refunded back against the adjustment.
 * @property-read string $original_refund_line_item_adjustment_id ID of the adjustment this amount was refunded against.
 * @property-read string $refund_line_item_adjustment_refund_id Unique identifier for this refund line item adjustment refund, prefixed `rliar_`.
 */
class RefundLineItemAdjustmentRefund extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'original_refund_line_item_adjustment_id', 'refund_line_item_adjustment_refund_id'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

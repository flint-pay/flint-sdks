<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'restocking_fee'|'withheld_amount'|'refund_adjustment'|'tax_adjustment'|string $adjustment_type What kind of adjustment this is.
 * @property-read \Flint\Model\Money $amount_money Amount withheld from the line's refund.
 * @property-read 'none'|'gross'|'tax'|string $applies_to Which part of the line the adjustment reduces.
 * @property-read \Flint\Model\RefundAdjustmentReason $reason Why the amount was withheld.
 * @property-read string $refund_line_item_adjustment_id Unique identifier for this refund line item adjustment, prefixed `rlia_`.
 * @property-read \Flint\Model\Money $refunded_money Part of the withheld amount that later refunds have returned.
 * @property-read \Flint\Model\Money $remaining_money Part of the withheld amount that can still be refunded: `amount_money` less `refunded_money`.
 */
class RefundLineItemAdjustment extends \Flint\FlintObject
{
    protected const FIELDS = ['adjustment_type', 'amount_money', 'applies_to', 'reason', 'refund_line_item_adjustment_id', 'refunded_money', 'remaining_money'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'reason' => \Flint\Model\RefundAdjustmentReason::class,
        'refunded_money' => \Flint\Model\Money::class,
        'remaining_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'quantity'|'amount'|string $allocation_basis Whether the line item was refunded by quantity or by amount.
 * @property-read \Flint\Model\Money $amount_money Part of the line's refund that applies to this modifier.
 * @property-read string $modifier_group_name Name of the modifier group the modifier belongs to.
 * @property-read string $name Name of the selected modifier recorded on the order line item.
 * @property-read string|null $order_line_item_modifier_id ID of the modifier on the order line item that this part of the refund applies to.
 * @property-read int $quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read string $refund_line_item_modifier_allocation_id Unique identifier for this modifier's share of the refund, prefixed rlima_.
 * @property-read bool $show_on_fulfillment Whether this selection appears in fulfillment details, recorded when selected.
 * @property-read bool $show_on_receipt Whether this selection appears on buyer receipts, recorded when selected.
 * @property-read 'catalog_modifier'|'text'|string $source_type Whether the selection is a catalog list modifier or buyer-entered text.
 * @property-read string|null $text_value Buyer-entered text recorded for a text modifier selection.
 */
class RefundLineItemModifierAllocation extends \Flint\FlintObject
{
    protected const FIELDS = ['allocation_basis', 'amount_money', 'modifier_group_name', 'name', 'order_line_item_modifier_id', 'quantity', 'refund_line_item_modifier_allocation_id', 'show_on_fulfillment', 'show_on_receipt', 'source_type', 'text_value'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

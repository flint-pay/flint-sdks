<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\RefundLineItemAdjustmentRefund>|null $adjustment_refunds Amounts refunded back against adjustments withheld by earlier refunds of this line.
 * @property-read list<\Flint\Model\RefundLineItemAdjustment>|null $adjustments Amounts withheld from this line's refund, such as a restocking fee.
 * @property-read \Flint\Model\RefundLineItemAutomaticRefund $automatic_refund What Flint calculated for the refunded portion of the line before adjustments.
 * @property-read string|null $bundle_id ID of the bundle the line was sold from.
 * @property-read list<\Flint\Model\CategoryReference>|null $categories Catalog categories of the item.
 * @property-read list<\Flint\Model\RefundLineItemModifierAllocation>|null $modifiers The part of the refund that applies to each modifier on the line.
 * @property-read string $order_id ID of the order that owns the refunded line item.
 * @property-read string $order_line_item_id ID of the order line item this allocation refunded.
 * @property-read string|null $product_id ID of the catalog product the line was sold from.
 * @property-read int $quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read \Flint\Model\Money $refunded_money Amount refunded for this line: the automatic refund less adjustments, plus any refunds back against earlier adjustments.
 * @property-read list<\Flint\Model\SelectedProductOption>|null $selected_options Variant options selected for the item, such as size and color.
 * @property-read string|null $sku SKU of the item as sold.
 * @property-read 'variant'|'bundle'|string|null $source_type Whether the line was sold as a catalog `variant` or a `bundle`.
 * @property-read list<\Flint\Model\RefundTaxBreakdownRefund>|null $tax_breakdown_refunds Tax reversed for each jurisdiction on this line.
 * @property-read 'automatic'|'explicit'|string $tax_refund_mode Whether Flint calculated the tax refunded (`automatic`) or you set it (`explicit`).
 * @property-read string|null $variant_id ID of the catalog variant the line was sold from.
 */
class RefundLineItemAllocation extends \Flint\FlintObject
{
    protected const FIELDS = ['adjustment_refunds', 'adjustments', 'automatic_refund', 'bundle_id', 'categories', 'modifiers', 'order_id', 'order_line_item_id', 'product_id', 'quantity', 'refunded_money', 'selected_options', 'sku', 'source_type', 'tax_breakdown_refunds', 'tax_refund_mode', 'variant_id'];
    protected const TYPES = [
        'adjustment_refunds' => [\Flint\Model\RefundLineItemAdjustmentRefund::class],
        'adjustments' => [\Flint\Model\RefundLineItemAdjustment::class],
        'automatic_refund' => \Flint\Model\RefundLineItemAutomaticRefund::class,
        'categories' => [\Flint\Model\CategoryReference::class],
        'modifiers' => [\Flint\Model\RefundLineItemModifierAllocation::class],
        'refunded_money' => \Flint\Model\Money::class,
        'selected_options' => [\Flint\Model\SelectedProductOption::class],
        'tax_breakdown_refunds' => [\Flint\Model\RefundTaxBreakdownRefund::class],
    ] + parent::TYPES;
}

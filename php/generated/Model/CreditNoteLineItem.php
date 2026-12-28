<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\CreditNoteCorrectionRequestAmount|\Flint\Model\CreditNoteCorrectionRequestQuantity $correction The correction that produced this line, using the same shape accepted by draft writes. Amount corrections return the requested billed value in amount_money, equal to total_money.
 * @property-read string $credit_note_line_item_id Unique identifier of the credit note line item.
 * @property-read \Flint\Model\Money $discount_money The credited share of the frozen line's remaining allocated merchandise discount, rounded half up in currency minor units.
 * @property-read string $invoice_line_item_id The invoice snapshot line this corrects.
 * @property-read string $name Label of the credited invoice line.
 * @property-read \Flint\Model\Money $subtotal_money Credited subtotal before the credited discount, in the source line's inclusive or additive price units. Balances the total after tax and discount are rounded from the remaining pool; it is not a rounded per-unit price.
 * @property-read \Flint\Model\Money $tax_money The credited share of the frozen line's remaining tax, rounded half up in currency minor units. Included tax is already part of total_money. Tax-exclusive consideration is total_money minus tax_money.
 * @property-read \Flint\Model\Money $total_money Billed value credited by this line. For inclusive tax, subtotal_money minus discount_money. For additive tax, subtotal_money minus discount_money plus tax_money. A full remaining-value correction consumes the exact remaining components.
 */
class CreditNoteLineItem extends \Flint\FlintObject
{
    protected const FIELDS = ['correction', 'credit_note_line_item_id', 'discount_money', 'invoice_line_item_id', 'name', 'subtotal_money', 'tax_money', 'total_money'];
    protected const TYPES = [
        'correction' => ['type' => ['amount' => \Flint\Model\CreditNoteCorrectionRequestAmount::class, 'quantity' => \Flint\Model\CreditNoteCorrectionRequestQuantity::class]],
        'discount_money' => \Flint\Model\Money::class,
        'subtotal_money' => \Flint\Model\Money::class,
        'tax_money' => \Flint\Model\Money::class,
        'total_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

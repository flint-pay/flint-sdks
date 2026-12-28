<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\SignedMoney $amount_money The row's signed amount. Informational rows do not contribute to the sum.
 * @property-read string|null $credit_note_number Number of the credit note a credit note row names.
 * @property-read bool $is_informational Whether the row is shown for information and left out of the sum, such as tax already included in prices, tax not applied, or money refunded to the buyer. A closing `total` or `amount_due` row is informational and states the sum. An opening or sole `total` row contributes to the sum.
 * @property-read 'subtotal'|'discount'|'charge'|'tax'|'tip'|'total'|'late_fee'|'late_fee_waived'|'payments'|'credit_note'|'credits'|'written_off'|'amount_due'|'refunded'|string $kind What the row shows.
 * @property-read string|null $name Buyer-facing discount, charge, tax jurisdiction, or payment method name. A promotion's discount row carries the promotion's buyer-facing `display_name`.
 * @property-read string|null $occurred_at When the late fee was assessed or waived, or the credit note issued.
 * @property-read int|float|null $percent Rate of a percent-based charge or a tax row, in percent units.
 * @property-read string|null $promotion_code Promotion code of a discount row.
 * @property-read 'sales_tax'|'use_tax'|'retail_delivery_fee'|'vat'|'gst'|'hst'|'pst'|'qst'|'none'|string|null $tax_type The kind of tax on a tax row.
 * @property-read 'standard_rated'|'not_taxable'|'customer_exempt'|'tax_disabled'|'location_required'|'calculation_incomplete'|'reverse_charge'|'not_collecting'|'not_supported'|'not_subject_to_tax'|string|null $taxability_reason Why a tax row's tax is what it is.
 * @property-read \Flint\Model\Money|null $taxable_money Taxable amount of a tax row. Tax is rounded line by line, so a row's `amount_money` can differ from `percent` of this amount.
 */
class InvoiceDocumentRow extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'credit_note_number', 'is_informational', 'kind', 'name', 'occurred_at', 'percent', 'promotion_code', 'tax_type', 'taxability_reason', 'taxable_money'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\SignedMoney::class,
        'taxable_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

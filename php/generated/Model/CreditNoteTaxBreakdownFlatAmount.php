<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'flat_amount'|string $calculation_type How the invoice calculated this tax, using a percentage rate or a fixed amount.
 * @property-read string $credit_note_line_item_id The corrected line in this credit note's line_items.
 * @property-read \Flint\Model\Money $flat_money The flat rate on the source invoice.
 * @property-read string $invoice_tax_breakdown_id The source tax_breakdown_id in the invoice snapshot.
 * @property-read \Flint\Model\TaxJurisdiction $jurisdiction The taxing authority that collected the tax on the invoice.
 * @property-read int|float|null $percent The original tax rate in percentage points, with up to four decimal places. Present on percentage rows.
 * @property-read 'additive'|'inclusive'|string $price_mode Whether the invoice price already included the tax.
 * @property-read \Flint\Model\Money $tax_money The tax amount credited by this row in the invoice currency.
 * @property-read 'sales_tax'|'use_tax'|'retail_delivery_fee'|'vat'|'gst'|'hst'|'pst'|'qst'|'none'|string $tax_type The kind of tax credited by this row.
 * @property-read 'standard_rated'|'not_taxable'|'customer_exempt'|'tax_disabled'|'location_required'|'calculation_incomplete'|'reverse_charge'|'not_collecting'|'not_supported'|'not_subject_to_tax'|string $taxability_reason Why the source invoice charged tax at this rate or charged no tax.
 * @property-read \Flint\Model\Money $taxable_money The taxable amount credited by this row in the invoice currency.
 */
class CreditNoteTaxBreakdownFlatAmount extends \Flint\FlintObject
{
    protected const FIELDS = ['calculation_type', 'credit_note_line_item_id', 'flat_money', 'invoice_tax_breakdown_id', 'jurisdiction', 'percent', 'price_mode', 'tax_money', 'tax_type', 'taxability_reason', 'taxable_money'];
    protected const TYPES = [
        'flat_money' => \Flint\Model\Money::class,
        'jurisdiction' => \Flint\Model\TaxJurisdiction::class,
        'tax_money' => \Flint\Model\Money::class,
        'taxable_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'flat_amount'|string $calculation_type How the tax is figured: a percentage of the taxable amount, or a fixed amount.
 * @property-read \Flint\Model\Money $flat_money The fixed tax amount. Present on `flat_amount` rows.
 * @property-read \Flint\Model\TaxJurisdiction $jurisdiction The taxing authority this row's tax is owed to.
 * @property-read int|float|null $percent Tax rate in percentage points, from 0 to 100 with up to four decimal places: `6.5` is 6.5%. Present on `percentage` rows.
 * @property-read 'additive'|'inclusive'|string $price_mode Whether the price this row taxes already includes the tax.
 * @property-read string|null $quote_charge_id Quote charge whose tax this row calculates. Omitted on other rows.
 * @property-read string|null $quote_line_item_id Quote line whose tax this row calculates. Omitted on other rows.
 * @property-read \Flint\Model\Money $tax_money The tax this row adds up to. Zero when the amount isn't taxable or the customer is tax-exempt.
 * @property-read 'sales_tax'|'use_tax'|'retail_delivery_fee'|'vat'|'gst'|'hst'|'pst'|'qst'|'none'|string $tax_type The kind of tax this row collects.
 * @property-read 'standard_rated'|'not_taxable'|'customer_exempt'|'tax_disabled'|'location_required'|'calculation_incomplete'|'reverse_charge'|'not_collecting'|'not_supported'|'not_subject_to_tax'|string $taxability_reason Why the row's tax is what it is.
 * @property-read \Flint\Model\Money $taxable_money The amount this row's tax is based on. On an additive percentage row it is the price, on an inclusive row it is the price minus the tax in it, and on a flat row it is the order's taxable amount. Zero when the amount isn't taxable.
 */
class QuoteTaxBreakdownFlatAmount extends \Flint\FlintObject
{
    protected const FIELDS = ['calculation_type', 'flat_money', 'jurisdiction', 'percent', 'price_mode', 'quote_charge_id', 'quote_line_item_id', 'tax_money', 'tax_type', 'taxability_reason', 'taxable_money'];
    protected const TYPES = [
        'flat_money' => \Flint\Model\Money::class,
        'jurisdiction' => \Flint\Model\TaxJurisdiction::class,
        'tax_money' => \Flint\Model\Money::class,
        'taxable_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

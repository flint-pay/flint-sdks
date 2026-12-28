<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'percentage'|string|null $calculation_type How the tax is figured: a percentage of the taxable amount, or a fixed amount.
 * @property-read \Flint\Model\Money|null $flat_money The fixed tax amount in the order currency. Send it with a `flat_amount` component; a `percentage` component doesn't take it.
 * @property-read \Flint\Model\TaxJurisdiction $jurisdiction The taxing jurisdiction this component's tax is owed to.
 * @property-read int|float $percent Tax rate in percentage points, from 0 to 100 with up to four decimal places: `6.5` is 6.5%. Send it with a `percentage` component; a `flat_amount` component doesn't take it.
 * @property-read 'sales_tax'|'use_tax'|'vat'|'gst'|'hst'|'pst'|'qst'|string $tax_type The kind of tax this component collects.
 * @property-read 'reverse_charge'|string|null $taxability_reason Optional reverse-charge treatment. Requires percent 0 and a non-US jurisdiction.
 */
class TaxComponentInput extends \Flint\FlintObject
{
    protected const FIELDS = ['calculation_type', 'flat_money', 'jurisdiction', 'percent', 'tax_type', 'taxability_reason'];
    protected const TYPES = [
        'flat_money' => \Flint\Model\Money::class,
        'jurisdiction' => \Flint\Model\TaxJurisdiction::class,
    ] + parent::TYPES;
}

<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $currency ISO 4217 code of the currency the VAT is stated in: the euro or the member state's national currency in the EU, sterling in the UK.
 * @property-read int|float $exchange_rate Units of currency for one unit of the invoice currency, rounded half up to at most 10 decimal places. tax_money and taxable_money are calculated from this value.
 * @property-read string $rate_date The ECB reference day, or the first day of the month an HMRC rate covers.
 * @property-read 'ecb'|'hmrc'|string $rate_source Who published the rate. Ignore values you don't recognize.
 * @property-read \Flint\Model\Money $tax_money The document's VAT for this currency: VAT summed in the invoice currency, times exchange_rate, rounded half up to the currency's minor units.
 * @property-read \Flint\Model\Money $taxable_money The amount the VAT was charged on, converted the same way.
 */
class TaxCurrencyConversion extends \Flint\FlintObject
{
    protected const FIELDS = ['currency', 'exchange_rate', 'rate_date', 'rate_source', 'tax_money', 'taxable_money'];
    protected const TYPES = [
        'tax_money' => \Flint\Model\Money::class,
        'taxable_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

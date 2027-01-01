<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\QuoteTaxCalculation|null $calculation How tax is calculated.
 * @property-read \Flint\Model\TaxCalculationInput|null $delivery_charge_calculation The delivery tax template supplied by the seller.
 * @property-read bool|null $enabled Whether to calculate tax.
 * @property-read \Flint\Model\QuoteTaxExemption|null $exemption The exemption selection supplied by the seller.
 * @property-read \Flint\Model\QuoteTaxLocation|null $location The location the seller supplied for calculating tax.
 */
class QuoteTax extends \Flint\FlintObject
{
    protected const FIELDS = ['calculation', 'delivery_charge_calculation', 'enabled', 'exemption', 'location'];
    protected const TYPES = [
        'calculation' => \Flint\Model\QuoteTaxCalculation::class,
        'delivery_charge_calculation' => \Flint\Model\TaxCalculationInput::class,
        'exemption' => \Flint\Model\QuoteTaxExemption::class,
        'location' => \Flint\Model\QuoteTaxLocation::class,
    ] + parent::TYPES;
}

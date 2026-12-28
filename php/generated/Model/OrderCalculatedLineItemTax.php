<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\TaxCalculationInput|null $calculation The tax you supply for this line item. Used when the order's tax `mode` is `external`.
 * @property-read 'general'|'physical_goods'|'digital_goods'|'software'|'saas'|'services'|'professional_services'|'food'|'prepared_food'|'clothing'|'medical_goods'|'admission'|string|null $line_item_tax_category Flint line-item tax category.
 * @property-read bool|null $taxable Whether the line item is subject to tax.
 */
class OrderCalculatedLineItemTax extends \Flint\FlintObject
{
    protected const FIELDS = ['calculation', 'line_item_tax_category', 'taxable'];
    protected const TYPES = [
        'calculation' => \Flint\Model\TaxCalculationInput::class,
    ] + parent::TYPES;
}

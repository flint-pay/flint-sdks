<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'general'|'physical_goods'|'digital_goods'|'software'|'saas'|'services'|'professional_services'|'food'|'prepared_food'|'clothing'|'medical_goods'|'admission'|string|null $line_item_tax_category Flint line-item tax category. A bundle line takes the stored category shared by all component variants when added; all must also share taxability. Unset uses the merchant default and equals only another unset category.
 * @property-read bool|null $taxable Whether the line is subject to tax. A bundle line takes the taxability shared by all component variants when added; they must also share their stored tax category.
 */
class OrderLineItemTax extends \Flint\FlintObject
{
    protected const FIELDS = ['line_item_tax_category', 'taxable'];
}

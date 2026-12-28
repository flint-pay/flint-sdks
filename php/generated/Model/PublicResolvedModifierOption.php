<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool $available Whether the choice can be selected now.
 * @property-read int|null $default_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read 'general'|'physical_goods'|'digital_goods'|'software'|'saas'|'services'|'professional_services'|'food'|'prepared_food'|'clothing'|'medical_goods'|'admission'|string|null $line_item_tax_category Flint line-item tax category.
 * @property-read string $modifier_id ID of the modifier this choice selects.
 * @property-read string $name Name of the choice.
 * @property-read int|null $position Position of the choice within its group.
 * @property-read bool|null $selected_by_default Whether the choice is selected when the buyer adds the item without choosing modifiers.
 * @property-read bool|null $show_on_fulfillment Whether the choice appears on fulfillment documents.
 * @property-read bool|null $show_on_receipt Whether the choice appears on receipts.
 * @property-read bool|null $taxable Whether the choice's price is subject to tax.
 * @property-read \Flint\Model\Money $unit_price_delta_money The amount the choice adds to the item's unit price.
 */
class PublicResolvedModifierOption extends \Flint\FlintObject
{
    protected const FIELDS = ['available', 'default_quantity', 'line_item_tax_category', 'modifier_id', 'name', 'position', 'selected_by_default', 'show_on_fulfillment', 'show_on_receipt', 'taxable', 'unit_price_delta_money'];
    protected const TYPES = [
        'unit_price_delta_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

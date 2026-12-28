<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool|null $available Whether this modifier can be offered in this set. Defaults to true; the modifier must also have status active.
 * @property-read int|null $default_quantity Overrides the modifier's default_quantity for this set. Omit it to use the modifier's value. Ignored when the choice is unavailable. Quantities are whole numbers; fractional quantities are not supported.
 * @property-read 'general'|'physical_goods'|'digital_goods'|'software'|'saas'|'services'|'professional_services'|'food'|'prepared_food'|'clothing'|'medical_goods'|'admission'|string|null $line_item_tax_category Overrides the modifier's line_item_tax_category for this set. Omit it to use the modifier's value.
 * @property-read string $modifier_id Identifier of the list modifier these overrides apply to.
 * @property-read bool|null $selected_by_default Overrides the modifier's selected_by_default for this set. Omit it to use the modifier's value. Ignored when the choice is unavailable.
 * @property-read bool|null $taxable Overrides the modifier's taxable for this set. Omit it to use the modifier's value.
 * @property-read \Flint\Model\Money|null $unit_price_delta_money Overrides the modifier's unit_price_delta_money for this set. Omit it to use the modifier's value.
 */
class ModifierOverride extends \Flint\FlintObject
{
    protected const FIELDS = ['available', 'default_quantity', 'line_item_tax_category', 'modifier_id', 'selected_by_default', 'taxable', 'unit_price_delta_money'];
    protected const TYPES = [
        'unit_price_delta_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

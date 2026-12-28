<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $created_at When the modifier was created, as an RFC3339 timestamp.
 * @property-read int|null $default_quantity Whole-number quantity selected by default. Used only when the choice is available and selected_by_default is true. A modifier set can override this value; fractional quantities are not supported.
 * @property-read 'general'|'physical_goods'|'digital_goods'|'software'|'saas'|'services'|'professional_services'|'food'|'prepared_food'|'clothing'|'medical_goods'|'admission'|string|null $line_item_tax_category Flint line-item tax category.
 * @property-read array<string, string>|null $metadata Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 * @property-read string|null $modifier_group_id Identifier of the group that owns this modifier. For an inline group, read the group through its modifier set.
 * @property-read string $modifier_id Stable identifier of the modifier. In a replacement request, include it to retain a modifier or omit it to create one.
 * @property-read string $name Name of the choice shown to buyers.
 * @property-read int $position Display position of the choice within its group; lower values appear first.
 * @property-read bool $selected_by_default Whether this choice is selected when the buyer has not supplied selections for the group. A modifier set can override this value; unavailable choices are never selected by default.
 * @property-read bool $show_on_fulfillment Whether this modifier appears in fulfillment details.
 * @property-read bool $show_on_receipt Whether this modifier appears on buyer receipts.
 * @property-read 'active'|'inactive'|'archived'|string $status Lifecycle status of the modifier. Only active modifiers can be offered to buyers.
 * @property-read bool|null $taxable Whether this modifier's price is taxable. A modifier set can override this value.
 * @property-read \Flint\Model\Money|null $unit_price_delta_money Amount added to the item's unit price for each unit of this modifier. A modifier set can override this value.
 * @property-read string|null $updated_at When the modifier last changed, as an RFC3339 timestamp.
 */
class Modifier extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'default_quantity', 'line_item_tax_category', 'metadata', 'modifier_group_id', 'modifier_id', 'name', 'position', 'selected_by_default', 'show_on_fulfillment', 'show_on_receipt', 'status', 'taxable', 'unit_price_delta_money', 'updated_at'];
    protected const TYPES = [
        'metadata' => ['*' => null],
        'unit_price_delta_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

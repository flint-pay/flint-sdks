<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read array<string, string>|null $metadata Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 * @property-read string $modifier_group_name Name of the modifier group recorded when this selection was added to the order line item.
 * @property-read string|null $modifier_id Identifier of the selected catalog modifier. If its group is owned by a modifier set (source: inline), read the group through GET /v1/modifier-sets/{modifier_set_id}; /v1/modifier-groups doesn't return it.
 * @property-read string $name Name of the selected modifier recorded on the order line item.
 * @property-read string $order_line_item_modifier_id Stable identifier of the selected modifier on this order line item.
 * @property-read int $quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read bool $show_on_fulfillment Whether this selection appears in fulfillment details, recorded when selected.
 * @property-read bool $show_on_receipt Whether this selection appears on buyer receipts, recorded when selected.
 * @property-read 'catalog_modifier'|'text'|string $source_type Whether the selection is a catalog list modifier or buyer-entered text.
 * @property-read \Flint\Model\TextModifierInput|null $text Selected text group and buyer-entered value. Read an inline text group through its owning modifier set.
 * @property-read string|null $text_value Buyer-entered text recorded for a text modifier selection.
 * @property-read \Flint\Model\Money $total_money Total price this selection adds to the line: `unit_price_delta_money` times the selection's `quantity` times the line item's `quantity`. Always 0 for text selections.
 * @property-read \Flint\Model\Money $unit_price_delta_money Amount added to the item's unit price for each unit of this selection, recorded when selected.
 */
class OrderLineItemModifier extends \Flint\FlintObject
{
    protected const FIELDS = ['metadata', 'modifier_group_name', 'modifier_id', 'name', 'order_line_item_modifier_id', 'quantity', 'show_on_fulfillment', 'show_on_receipt', 'source_type', 'text', 'text_value', 'total_money', 'unit_price_delta_money'];
    protected const TYPES = [
        'metadata' => ['*' => null],
        'text' => \Flint\Model\TextModifierInput::class,
        'total_money' => \Flint\Model\Money::class,
        'unit_price_delta_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

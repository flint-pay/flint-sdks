<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read array<string, string>|null $metadata Caller-owned metadata for this selection, returned on the order line item's modifier. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 * @property-read string $modifier_id ID of the existing modifier. Treated as an opaque resource reference; accepted spellings follow resource ID validation. Its resolved price and the resulting line subtotal must satisfy the order money ceiling. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 * @property-read string|null $order_line_item_modifier_id Existing selection ID to retain during replacement.
 * @property-read int|null $quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read \Flint\Model\TextModifierInput|null $text The text to use. Send it with a `text` modifier.
 * @property-read 'catalog' $type Selects the type branch.
 */
class OrderLineItemModifierInputCatalog extends \Flint\FlintObject
{
    protected const FIELDS = ['metadata', 'modifier_id', 'order_line_item_modifier_id', 'quantity', 'text', 'type'];
    protected const TYPES = [
        'metadata' => ['*' => null],
        'text' => \Flint\Model\TextModifierInput::class,
    ] + parent::TYPES;
}

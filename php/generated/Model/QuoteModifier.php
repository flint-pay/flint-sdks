<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read array<string, string> $metadata Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 * @property-read string $modifier_group_name Display name of the modifier group.
 * @property-read string|null $modifier_id ID of the selected catalog modifier.
 * @property-read string $name Display name.
 * @property-read int $quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read bool $show_on_fulfillment Whether to show this modifier in fulfillment instructions.
 * @property-read bool $show_on_receipt Whether to print this modifier on receipts.
 * @property-read 'catalog_modifier'|'text'|string $source_type Whether the modifier came from the catalog or was typed in.
 * @property-read \Flint\Model\QuoteTextModifier|null $text The typed modifier and its group.
 * @property-read \Flint\Model\Money $total_money Amount after applicable discounts, charges, and tax.
 * @property-read \Flint\Model\Money $unit_price_delta_money How much the modifier adds to one unit's price.
 */
class QuoteModifier extends \Flint\FlintObject
{
    protected const FIELDS = ['metadata', 'modifier_group_name', 'modifier_id', 'name', 'quantity', 'show_on_fulfillment', 'show_on_receipt', 'source_type', 'text', 'total_money', 'unit_price_delta_money'];
    protected const TYPES = [
        'metadata' => ['*' => null],
        'text' => \Flint\Model\QuoteTextModifier::class,
        'total_money' => \Flint\Model\Money::class,
        'unit_price_delta_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

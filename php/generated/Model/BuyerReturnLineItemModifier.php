<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read array<string, mixed> $metadata Always empty for buyer credentials.
 * @property-read string $modifier_group_name Name of the modifier group recorded when this selection was added to the order line item.
 * @property-read string $name Name of the selected modifier recorded on the order line item.
 * @property-read 'per_item'|'per_line'|string $pricing_scope Whether this selection's price applies to each unit of the line item or once to the whole line.
 * @property-read int $quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read bool $show_on_fulfillment Whether this selection appears in fulfillment details, recorded when selected.
 * @property-read bool $show_on_receipt Whether this selection appears on buyer receipts, recorded when selected.
 * @property-read string|null $text_value Buyer-entered text recorded for a text modifier selection.
 * @property-read \Flint\Model\Money $total_money Total price this selection adds to the line.
 * @property-read \Flint\Model\Money $unit_price_delta_money Amount added to the item's unit price for each unit of this selection, recorded when selected.
 */
class BuyerReturnLineItemModifier extends \Flint\FlintObject
{
    protected const FIELDS = ['metadata', 'modifier_group_name', 'name', 'pricing_scope', 'quantity', 'show_on_fulfillment', 'show_on_receipt', 'text_value', 'total_money', 'unit_price_delta_money'];
    protected const TYPES = [
        'metadata' => ['*' => null],
        'total_money' => \Flint\Model\Money::class,
        'unit_price_delta_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

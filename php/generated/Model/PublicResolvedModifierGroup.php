<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool|null $allow_quantities Whether the buyer can select more than one unit of an option. Omitted when they can't.
 * @property-read int|null $max_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read int|null $max_selected Most options the buyer can select from a list group. Omitted when the group sets no limit.
 * @property-read int|null $max_total_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read int|null $min_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read int|null $min_selected Fewest options the buyer must select from a list group. Omitted when the group sets no minimum.
 * @property-read string $modifier_group_id ID of the modifier group.
 * @property-read 'list'|'text'|string $modifier_group_type Whether the buyer chooses from a list of options or enters text.
 * @property-read string $name Name of the group shown to the buyer.
 * @property-read list<\Flint\Model\PublicResolvedModifierOption>|null $options Options the buyer can choose from in a list group. Empty for a text group.
 * @property-read int|null $position Position of the group among the groups offered for the line item. Lower values appear first.
 * @property-read 'per_item'|'per_line'|string|null $pricing_scope How the price of a selected option scales with the line item's quantity.
 * @property-read bool|null $show_on_fulfillment Whether the buyer's selections from this group appear in fulfillment details. Omitted when they don't.
 * @property-read bool|null $show_on_receipt Whether the buyer's selections from this group appear on receipts. Omitted when they don't.
 * @property-read \Flint\Model\PublicResolvedTextModifier|null $text Entry rules for a text group. Omitted for a list group.
 */
class PublicResolvedModifierGroup extends \Flint\FlintObject
{
    protected const FIELDS = ['allow_quantities', 'max_quantity', 'max_selected', 'max_total_quantity', 'min_quantity', 'min_selected', 'modifier_group_id', 'modifier_group_type', 'name', 'options', 'position', 'pricing_scope', 'show_on_fulfillment', 'show_on_receipt', 'text'];
    protected const TYPES = [
        'options' => [\Flint\Model\PublicResolvedModifierOption::class],
        'text' => \Flint\Model\PublicResolvedTextModifier::class,
    ] + parent::TYPES;
}

<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $display_name Overrides the group's name for this set. Omit it to use the group's name.
 * @property-read int|null $max_selected Overrides the group's max_selected for this set. Omit it to use the group's value. Accepted only for list groups; if neither value is set, there is no limit.
 * @property-read int|null $min_selected Overrides the group's min_selected for this set. Omit it to use the group's value. Accepted only for list groups; set min_selected: 1 to require a selection. If neither value is set, the minimum is 0.
 * @property-read \Flint\Model\ModifierGroup $modifier_group Full modifier group for this entry, with the same representation as GET /v1/modifier-groups/{modifier_group_id}. Archived modifiers are excluded for either source, including when the group is archived.
 * @property-read string $modifier_group_id Stable identifier of the group contained in this entry, for either source.
 * @property-read list<\Flint\Model\ModifierOverride>|null $modifier_overrides Overrides for individual list modifiers in this set. A choice is offered only when its status is active and its override's available is not false.
 * @property-read string $modifier_set_group_id Stable identifier of this group entry within the set. In a replacement request, include it to retain an entry or omit it to create one.
 * @property-read int $position Display position of this group within the set; lower values appear first.
 * @property-read bool|null $required Overrides the group's text.required for this set. Omit it to use the group's value. Accepted only for text groups; for a list group, set min_selected: 1 to require a selection.
 * @property-read bool|null $show_on_fulfillment Overrides the group's show_on_fulfillment for this set. Omit it to use the group's value.
 * @property-read bool|null $show_on_receipt Overrides the group's show_on_receipt for this set. Omit it to use the group's value.
 * @property-read 'existing'|'inline'|string $source Inline groups are owned by this modifier set. Existing groups are independent resources referenced by this set.
 */
class ModifierSetGroup extends \Flint\FlintObject
{
    protected const FIELDS = ['display_name', 'max_selected', 'min_selected', 'modifier_group', 'modifier_group_id', 'modifier_overrides', 'modifier_set_group_id', 'position', 'required', 'show_on_fulfillment', 'show_on_receipt', 'source'];
    protected const TYPES = [
        'modifier_group' => \Flint\Model\ModifierGroup::class,
        'modifier_overrides' => [\Flint\Model\ModifierOverride::class],
    ] + parent::TYPES;
}

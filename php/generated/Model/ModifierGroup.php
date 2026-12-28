<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool $allow_quantities Whether buyers can select more than one unit of a list modifier.
 * @property-read string|null $created_at When the modifier group was created, as an RFC3339 timestamp.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read int|null $max_quantity Maximum whole-number quantity for each selected list modifier when allow_quantities is true; fractional quantities are not supported.
 * @property-read int|null $max_selected Maximum number of distinct modifiers buyers can select from a list group. Omit it for no limit. A modifier set can override this value.
 * @property-read int|null $max_total_quantity Maximum combined whole-number quantity across selected list modifiers; fractional quantities are not supported.
 * @property-read string|null $merchant_id Identifier of the merchant that owns this modifier group.
 * @property-read array<string, string>|null $metadata Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 * @property-read int|null $min_quantity Minimum whole-number quantity for each selected list modifier when allow_quantities is true; fractional quantities are not supported.
 * @property-read int|null $min_selected Minimum number of distinct modifiers buyers must select from a list group. Omit it to require no selections. A modifier set can override this value.
 * @property-read string $modifier_group_id Stable identifier of the modifier group. For a group a modifier set owns (`source: inline`), read it through `GET /v1/modifier-sets/{modifier_set_id}`; `/v1/modifier-groups` doesn't return it.
 * @property-read 'list'|'text'|string $modifier_group_type Whether buyers choose from a list of modifiers or enter text. On create, inferred as text when text configuration is supplied, otherwise list.
 * @property-read list<\Flint\Model\Modifier> $modifiers Choices in a list group. Only active modifiers whose set override's available is not false are offered to buyers. Text groups do not have choices.
 * @property-read string $name Name of the modifier group shown to buyers.
 * @property-read bool $show_on_fulfillment Whether selections from this group appear in fulfillment details unless overridden for a modifier set.
 * @property-read bool $show_on_receipt Whether selections from this group appear on buyer receipts unless overridden for a modifier set.
 * @property-read 'active'|'inactive'|'archived'|string $status Lifecycle status of the modifier group. Only active groups can be offered to buyers; archived groups remain readable and cannot be edited.
 * @property-read \Flint\Model\TextModifierConfig|null $text Text entry rules for a text group. Use text.required to require a value; list groups use min_selected instead.
 * @property-read string|null $updated_at When the modifier group or its modifiers last changed, as an RFC3339 timestamp.
 * @property-read int $version Version of the modifier group and its modifiers.
 */
class ModifierGroup extends \Flint\FlintObject
{
    protected const FIELDS = ['allow_quantities', 'created_at', 'external_reference_id', 'max_quantity', 'max_selected', 'max_total_quantity', 'merchant_id', 'metadata', 'min_quantity', 'min_selected', 'modifier_group_id', 'modifier_group_type', 'modifiers', 'name', 'show_on_fulfillment', 'show_on_receipt', 'status', 'text', 'updated_at', 'version'];
    protected const TYPES = [
        'metadata' => ['*' => null],
        'modifiers' => [\Flint\Model\Modifier::class],
        'text' => \Flint\Model\TextModifierConfig::class,
    ] + parent::TYPES;
}

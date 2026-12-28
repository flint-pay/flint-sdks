<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'active'|'inactive'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   query?: string, // Search across modifier set ID, external reference ID, and name. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as ms_01.
 *   sort_by?: 'created_at'|'updated_at', // Field to sort by. Defaults to created_at; ties are broken by modifier_set_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type CreateModifierInput array{
 *   default_quantity?: int, // Whole-number quantity selected by default. Used only when the choice is available and selected_by_default is true. A modifier set can override this value; fractional quantities are not supported.
 *   line_item_tax_category?: 'general'|'physical_goods'|'digital_goods'|'software'|'saas'|'services'|'professional_services'|'food'|'prepared_food'|'clothing'|'medical_goods'|'admission', // Flint line-item tax category.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name: string, // Name of the choice shown to buyers. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   position?: int, // Display position of the choice within its group; lower values appear first.
 *   selected_by_default?: bool, // Whether this choice is selected when the buyer has not supplied selections for the group. A modifier set can override this value; unavailable choices are never selected by default.
 *   show_on_fulfillment?: bool, // Whether this modifier appears in fulfillment details.
 *   show_on_receipt?: bool, // Whether this modifier appears on buyer receipts.
 *   status?: 'active'|'inactive', // Lifecycle status of the modifier. Only active modifiers can be offered to buyers.
 *   taxable?: bool, // Whether this modifier's price is taxable. A modifier set can override this value.
 *   unit_price_delta_money?: Money, // Amount added to the item's unit price for each unit of this modifier. A modifier set can override this value.
 * }
 * @phpstan-type TextModifierConfigInput array{
 *   max_length?: int, // Maximum length of the buyer's text in UTF-8 bytes after trimming surrounding whitespace, from 1 to 500.
 *   min_length?: int, // Minimum length of the buyer's text in UTF-8 bytes after trimming surrounding whitespace. Must be 0 or more, and no more than `max_length`.
 *   multiline?: bool, // Whether the buyer's text can include line breaks.
 *   required?: bool, // Whether buyers must enter text for this group. A modifier set's required override takes precedence.
 * }
 * @phpstan-type CreateInlineModifierGroupInput array{
 *   allow_quantities?: bool, // Whether buyers can select more than one unit of a list modifier.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   max_quantity?: int, // Maximum whole-number quantity for each selected list modifier when allow_quantities is true; fractional quantities are not supported.
 *   max_selected?: int, // Maximum number of distinct modifiers buyers can select from a list group. Omit it for no limit. A modifier set can override this value.
 *   max_total_quantity?: int, // Maximum combined whole-number quantity across selected list modifiers; fractional quantities are not supported.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   min_quantity?: int, // Minimum whole-number quantity for each selected list modifier when allow_quantities is true; fractional quantities are not supported.
 *   min_selected?: int, // Minimum number of distinct modifiers buyers must select from a list group. Omit it to require no selections. A modifier set can override this value.
 *   modifier_group_type?: 'list'|'text', // Whether buyers choose from a list of modifiers or enter text. On create, inferred as text when text configuration is supplied, otherwise list.
 *   modifiers?: list<CreateModifierInput>, // Choices in a list group. Only active modifiers whose set override's available is not false are offered to buyers. Text groups do not have choices.
 *   name: string, // Name of the modifier group shown to buyers. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   show_on_fulfillment?: bool, // Whether selections from this group appear in fulfillment details unless overridden for a modifier set.
 *   show_on_receipt?: bool, // Whether selections from this group appear on buyer receipts unless overridden for a modifier set.
 *   status?: 'active'|'inactive', // Lifecycle status of the modifier group. Only active groups can be offered to buyers; archived groups remain readable and cannot be edited.
 *   text?: TextModifierConfigInput, // Text entry rules for a text group. Use text.required to require a value; list groups use min_selected instead.
 * }
 * @phpstan-type ModifierOverrideInput array{
 *   available?: bool, // Whether this modifier can be offered in this set. Defaults to true; the modifier must also have status active.
 *   default_quantity?: int, // Overrides the modifier's default_quantity for this set. Omit it to use the modifier's value. Ignored when the choice is unavailable. Quantities are whole numbers; fractional quantities are not supported.
 *   line_item_tax_category?: 'general'|'physical_goods'|'digital_goods'|'software'|'saas'|'services'|'professional_services'|'food'|'prepared_food'|'clothing'|'medical_goods'|'admission', // Overrides the modifier's line_item_tax_category for this set. Omit it to use the modifier's value.
 *   modifier_id: string, // Identifier of the list modifier these overrides apply to.
 *   selected_by_default?: bool, // Overrides the modifier's selected_by_default for this set. Omit it to use the modifier's value. Ignored when the choice is unavailable.
 *   taxable?: bool, // Overrides the modifier's taxable for this set. Omit it to use the modifier's value.
 *   unit_price_delta_money?: Money, // Overrides the modifier's unit_price_delta_money for this set. Omit it to use the modifier's value.
 * }
 * @phpstan-type CreateModifierSetGroupInputExisting array{
 *   display_name?: string, // Overrides the group's name for this set. Omit it to use the group's name.
 *   max_selected?: int, // Overrides the group's max_selected for this set. Omit it to use the group's value. Accepted only for list groups; if neither value is set, there is no limit.
 *   min_selected?: int, // Overrides the group's min_selected for this set. Omit it to use the group's value. Accepted only for list groups; set min_selected: 1 to require a selection. If neither value is set, the minimum is 0.
 *   modifier_group?: CreateInlineModifierGroupInput, // Modifier group owned by this set when source is inline. Read this group through GET /v1/modifier-sets/{modifier_set_id}; /v1/modifier-groups doesn't return it.
 *   modifier_group_id: string, // Identifier of the independent modifier group referenced when source is existing.
 *   modifier_overrides?: list<ModifierOverrideInput>, // Overrides for individual list modifiers in this set. A choice is offered only when its status is active and its override's available is not false.
 *   position?: int, // Display position of this group within the set; lower values appear first.
 *   required?: bool, // Overrides the group's text.required for this set. Omit it to use the group's value. Accepted only for text groups; for a list group, set min_selected: 1 to require a selection.
 *   show_on_fulfillment?: bool, // Overrides the group's show_on_fulfillment for this set. Omit it to use the group's value.
 *   show_on_receipt?: bool, // Overrides the group's show_on_receipt for this set. Omit it to use the group's value.
 *   source: 'existing', // Use inline for a modifier group owned by this modifier set, or existing to reference an independent modifier group.
 * }
 * @phpstan-type CreateModifierSetGroupInputInline array{
 *   display_name?: string, // Overrides the group's name for this set. Omit it to use the group's name.
 *   max_selected?: int, // Overrides the group's max_selected for this set. Omit it to use the group's value. Accepted only for list groups; if neither value is set, there is no limit.
 *   min_selected?: int, // Overrides the group's min_selected for this set. Omit it to use the group's value. Accepted only for list groups; set min_selected: 1 to require a selection. If neither value is set, the minimum is 0.
 *   modifier_group: CreateInlineModifierGroupInput, // Modifier group owned by this set when source is inline. Read this group through GET /v1/modifier-sets/{modifier_set_id}; /v1/modifier-groups doesn't return it.
 *   modifier_group_id?: string, // Identifier of the independent modifier group referenced when source is existing.
 *   modifier_overrides?: list<ModifierOverrideInput>, // Overrides for individual list modifiers in this set. A choice is offered only when its status is active and its override's available is not false.
 *   position?: int, // Display position of this group within the set; lower values appear first.
 *   required?: bool, // Overrides the group's text.required for this set. Omit it to use the group's value. Accepted only for text groups; for a list group, set min_selected: 1 to require a selection.
 *   show_on_fulfillment?: bool, // Overrides the group's show_on_fulfillment for this set. Omit it to use the group's value.
 *   show_on_receipt?: bool, // Overrides the group's show_on_receipt for this set. Omit it to use the group's value.
 *   source: 'inline', // Use inline for a modifier group owned by this modifier set, or existing to reference an independent modifier group.
 * }
 * @phpstan-type CreateModifierSetGroupInput CreateModifierSetGroupInputExisting|CreateModifierSetGroupInputInline
 * @phpstan-type CreateModifierSetRequest array{
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   modifier_groups?: list<CreateModifierSetGroupInput>, // Ordered group entries in this set, including references to reusable groups and groups owned by the set.
 *   name: string, // Name used to identify this modifier set. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   status?: 'active'|'inactive', // Lifecycle status of the modifier set. Only active sets can be offered to buyers; archived sets remain readable and cannot be edited.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Optional modifier set version last read by the caller.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type ModifierInput array{
 *   default_quantity?: int, // Whole-number quantity selected by default. Used only when the choice is available and selected_by_default is true. A modifier set can override this value; fractional quantities are not supported.
 *   line_item_tax_category?: 'general'|'physical_goods'|'digital_goods'|'software'|'saas'|'services'|'professional_services'|'food'|'prepared_food'|'clothing'|'medical_goods'|'admission', // Flint line-item tax category.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   modifier_id?: string, // Stable identifier of the modifier. In a replacement request, include it to retain a modifier or omit it to create one.
 *   name: string, // Name of the choice shown to buyers. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   position?: int, // Display position of the choice within its group; lower values appear first.
 *   selected_by_default?: bool, // Whether this choice is selected when the buyer has not supplied selections for the group. A modifier set can override this value; unavailable choices are never selected by default.
 *   show_on_fulfillment?: bool, // Whether this modifier appears in fulfillment details.
 *   show_on_receipt?: bool, // Whether this modifier appears on buyer receipts.
 *   status?: 'active'|'inactive', // Lifecycle status of the modifier. Only active modifiers can be offered to buyers.
 *   taxable?: bool, // Whether this modifier's price is taxable. A modifier set can override this value.
 *   unit_price_delta_money?: Money, // Amount added to the item's unit price for each unit of this modifier. A modifier set can override this value.
 * }
 * @phpstan-type InlineModifierGroupInput array{
 *   allow_quantities?: bool, // Whether buyers can select more than one unit of a list modifier.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   max_quantity?: int, // Maximum whole-number quantity for each selected list modifier when allow_quantities is true; fractional quantities are not supported.
 *   max_selected?: int, // Maximum number of distinct modifiers buyers can select from a list group. Omit it for no limit. A modifier set can override this value.
 *   max_total_quantity?: int, // Maximum combined whole-number quantity across selected list modifiers; fractional quantities are not supported.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   min_quantity?: int, // Minimum whole-number quantity for each selected list modifier when allow_quantities is true; fractional quantities are not supported.
 *   min_selected?: int, // Minimum number of distinct modifiers buyers must select from a list group. Omit it to require no selections. A modifier set can override this value.
 *   modifier_group_id?: string, // Stable identifier of the modifier group. For a group a modifier set owns (`source: inline`), read it through `GET /v1/modifier-sets/{modifier_set_id}`; `/v1/modifier-groups` doesn't return it.
 *   modifier_group_type?: 'list'|'text', // Whether buyers choose from a list of modifiers or enter text. On create, inferred as text when text configuration is supplied, otherwise list.
 *   modifiers?: list<ModifierInput>, // Choices in a list group. Only active modifiers whose set override's available is not false are offered to buyers. Text groups do not have choices.
 *   name: string, // Name of the modifier group shown to buyers. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   show_on_fulfillment?: bool, // Whether selections from this group appear in fulfillment details unless overridden for a modifier set.
 *   show_on_receipt?: bool, // Whether selections from this group appear on buyer receipts unless overridden for a modifier set.
 *   status?: 'active'|'inactive', // Lifecycle status of the modifier group. Only active groups can be offered to buyers; archived groups remain readable and cannot be edited.
 *   text?: TextModifierConfigInput, // Text entry rules for a text group. Use text.required to require a value; list groups use min_selected instead.
 * }
 * @phpstan-type ModifierSetGroupInputExisting array{
 *   display_name?: string, // Overrides the group's name for this set. Omit it to use the group's name.
 *   max_selected?: int, // Overrides the group's max_selected for this set. Omit it to use the group's value. Accepted only for list groups; if neither value is set, there is no limit.
 *   min_selected?: int, // Overrides the group's min_selected for this set. Omit it to use the group's value. Accepted only for list groups; set min_selected: 1 to require a selection. If neither value is set, the minimum is 0.
 *   modifier_group?: InlineModifierGroupInput, // Modifier group owned by this set when source is inline. Read this group through GET /v1/modifier-sets/{modifier_set_id}; /v1/modifier-groups doesn't return it.
 *   modifier_group_id: string, // Identifier of the independent modifier group referenced when source is existing.
 *   modifier_overrides?: list<ModifierOverrideInput>, // Overrides for individual list modifiers in this set. A choice is offered only when its status is active and its override's available is not false.
 *   modifier_set_group_id?: string, // Stable identifier of this group entry within the set. In a replacement request, include it to retain an entry or omit it to create one.
 *   position?: int, // Display position of this group within the set; lower values appear first.
 *   required?: bool, // Overrides the group's text.required for this set. Omit it to use the group's value. Accepted only for text groups; for a list group, set min_selected: 1 to require a selection.
 *   show_on_fulfillment?: bool, // Overrides the group's show_on_fulfillment for this set. Omit it to use the group's value.
 *   show_on_receipt?: bool, // Overrides the group's show_on_receipt for this set. Omit it to use the group's value.
 *   source: 'existing', // Use inline for a modifier group owned by this modifier set, or existing to reference an independent modifier group.
 * }
 * @phpstan-type ModifierSetGroupInputInline array{
 *   display_name?: string, // Overrides the group's name for this set. Omit it to use the group's name.
 *   max_selected?: int, // Overrides the group's max_selected for this set. Omit it to use the group's value. Accepted only for list groups; if neither value is set, there is no limit.
 *   min_selected?: int, // Overrides the group's min_selected for this set. Omit it to use the group's value. Accepted only for list groups; set min_selected: 1 to require a selection. If neither value is set, the minimum is 0.
 *   modifier_group: InlineModifierGroupInput, // Modifier group owned by this set when source is inline. Read this group through GET /v1/modifier-sets/{modifier_set_id}; /v1/modifier-groups doesn't return it.
 *   modifier_group_id?: string, // Identifier of the independent modifier group referenced when source is existing.
 *   modifier_overrides?: list<ModifierOverrideInput>, // Overrides for individual list modifiers in this set. A choice is offered only when its status is active and its override's available is not false.
 *   modifier_set_group_id?: string, // Stable identifier of this group entry within the set. In a replacement request, include it to retain an entry or omit it to create one.
 *   position?: int, // Display position of this group within the set; lower values appear first.
 *   required?: bool, // Overrides the group's text.required for this set. Omit it to use the group's value. Accepted only for text groups; for a list group, set min_selected: 1 to require a selection.
 *   show_on_fulfillment?: bool, // Overrides the group's show_on_fulfillment for this set. Omit it to use the group's value.
 *   show_on_receipt?: bool, // Overrides the group's show_on_receipt for this set. Omit it to use the group's value.
 *   source: 'inline', // Use inline for a modifier group owned by this modifier set, or existing to reference an independent modifier group.
 * }
 * @phpstan-type ModifierSetGroupInput ModifierSetGroupInputExisting|ModifierSetGroupInputInline
 * @phpstan-type UpdateModifierSetRequest array{
 *   expected_version?: int, // Modifier set version last read by the caller. Required when modifier_groups is present.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   metadata?: MetadataPatchInput|null, // Omitted metadata is unchanged. Objects merge by key, null values delete keys, an empty object is a no-op, and null clears all metadata. The merged map can contain at most 50 keys. This operation also limits the metadata object you send, before merging: at most 50 keys, counting null deletions, each key 1 to 256 Unicode code points, and at most 32768 UTF-8 bytes of keys plus values.
 *   modifier_groups?: list<ModifierSetGroupInput>, // Replaces the set's group entries atomically. Include modifier_set_group_id to retain an entry or omit it to create one. Entries omitted from the array are removed. Omit the array to leave entries unchanged; send [] to clear them.
 *   name?: string, // Name used to identify this modifier set. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   status?: 'active'|'inactive', // Lifecycle status of the modifier set. Only active sets can be offered to buyers; archived sets remain readable and cannot be edited.
 * }
 */
final class ModifierSets extends \Flint\Core\Service
{
    /**
     * List modifier sets
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\ModifierSet>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/modifier-sets', [], $params, null);
    }

    /**
     * Create modifier set
     *
     * @param CreateModifierSetRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ModifierSet
    {
        return $this->api->call('POST /v1/modifier-sets', [], $params, $idempotencyKey);
    }

    /**
     * Retire modifier set
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $modifierSetId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\ModifierSet
    {
        return $this->api->call('DELETE /v1/modifier-sets/{modifier_set_id}', [$modifierSetId], $params, $idempotencyKey);
    }

    /**
     * Get modifier set
     *
     * @throws \Flint\FlintException
     */
    public function get(string $modifierSetId): \Flint\Model\ModifierSet
    {
        return $this->api->call('GET /v1/modifier-sets/{modifier_set_id}', [$modifierSetId], null, null);
    }

    /**
     * Update modifier set
     *
     * @param UpdateModifierSetRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $modifierSetId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ModifierSet
    {
        return $this->api->call('PATCH /v1/modifier-sets/{modifier_set_id}', [$modifierSetId], $params, $idempotencyKey);
    }
}

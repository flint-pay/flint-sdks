<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $created_at When the modifier set was created, as an RFC3339 timestamp.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read string|null $merchant_id Identifier of the merchant that owns this modifier set.
 * @property-read array<string, string>|null $metadata Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 * @property-read list<\Flint\Model\ModifierSetGroup> $modifier_groups Ordered group entries in this set, including the full content of reusable groups and groups owned by the set.
 * @property-read string $modifier_set_id Stable identifier of the modifier set assigned to catalog items.
 * @property-read string $name Name used to identify this modifier set.
 * @property-read 'active'|'inactive'|'archived'|string $status Lifecycle status of the modifier set. Only active sets can be offered to buyers; archived sets remain readable and cannot be edited.
 * @property-read string|null $updated_at When the modifier set or any group it contains last changed, as an RFC3339 timestamp.
 * @property-read int $version Version of the modifier set, including the groups it contains.
 */
class ModifierSet extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'external_reference_id', 'merchant_id', 'metadata', 'modifier_groups', 'modifier_set_id', 'name', 'status', 'updated_at', 'version'];
    protected const TYPES = [
        'metadata' => ['*' => null],
        'modifier_groups' => [\Flint\Model\ModifierSetGroup::class],
    ] + parent::TYPES;
}

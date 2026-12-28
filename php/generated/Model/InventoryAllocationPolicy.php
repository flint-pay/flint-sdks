<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\InventoryAllocationPolicyConfiguration $configuration Routing rules: ranked groups of Locations, whether demand can be split, and the most Locations one assignment may use.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string $current_inventory_allocation_policy_revision_id The immutable revision containing this policy's current routing configuration. Replacing configuration publishes a new revision; other policy edits keep this ID.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read string $inventory_allocation_policy_id ID of the policy this revision belongs to.
 * @property-read array<string, string> $metadata Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 * @property-read string $name Merchant-facing policy name.
 * @property-read 'active'|'inactive'|'archived'|string $status Current allocation policy status.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 */
class InventoryAllocationPolicy extends \Flint\FlintObject
{
    protected const FIELDS = ['configuration', 'created_at', 'current_inventory_allocation_policy_revision_id', 'external_reference_id', 'inventory_allocation_policy_id', 'metadata', 'name', 'status', 'updated_at', 'version'];
    protected const TYPES = [
        'configuration' => \Flint\Model\InventoryAllocationPolicyConfiguration::class,
        'metadata' => ['*' => null],
    ] + parent::TYPES;
}

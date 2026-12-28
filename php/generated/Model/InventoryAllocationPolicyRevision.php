<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\InventoryAllocationPolicyConfiguration $configuration Routing rules: ranked groups of Locations, whether demand can be split, and the most Locations one assignment may use.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string $inventory_allocation_policy_id ID of the policy this revision belongs to.
 * @property-read string $inventory_allocation_policy_revision_id Unique identifier for this inventory allocation policy revision, prefixed `invpv_`.
 */
class InventoryAllocationPolicyRevision extends \Flint\FlintObject
{
    protected const FIELDS = ['configuration', 'created_at', 'inventory_allocation_policy_id', 'inventory_allocation_policy_revision_id'];
    protected const TYPES = [
        'configuration' => \Flint\Model\InventoryAllocationPolicyConfiguration::class,
    ] + parent::TYPES;
}

<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\BackorderPolicy $backorder Backorder settings shared by every variant using this inventory item.
 * @property-read string|null $barcode Optional searchable barcode.
 * @property-read string $created_at Time the inventory item was created.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read string $inventory_item_id Stable inventory item ID.
 * @property-read array<string, string> $metadata Caller-owned metadata.
 * @property-read string $name Merchant-facing inventory item name.
 * @property-read string|null $sku Optional searchable stock-keeping unit.
 * @property-read 'active'|'inactive'|'archived'|string $status Current inventory item lifecycle status.
 * @property-read string $updated_at Time the inventory item last changed.
 * @property-read int $version Optimistic-concurrency version for item writes.
 */
class InventoryItem extends \Flint\FlintObject
{
    protected const FIELDS = ['backorder', 'barcode', 'created_at', 'external_reference_id', 'inventory_item_id', 'metadata', 'name', 'sku', 'status', 'updated_at', 'version'];
    protected const TYPES = [
        'backorder' => \Flint\Model\BackorderPolicy::class,
        'metadata' => ['*' => null],
    ] + parent::TYPES;
}

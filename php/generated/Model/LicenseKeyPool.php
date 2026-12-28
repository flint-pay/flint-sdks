<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $available_quantity Count of keys still for sale, expressed as a whole number because fractional quantities are not supported.
 * @property-read string $created_at When the pool was created.
 * @property-read int $held_quantity Count of keys reserved for payments in progress, expressed as a whole number because fractional quantities are not supported.
 * @property-read int $issued_quantity Count of keys assigned to licenses, expressed as a whole number because fractional quantities are not supported.
 * @property-read string $license_key_pool_id The license key pool ID.
 * @property-read int|null $low_stock_threshold Available quantity at or below which the pool is low on stock. Null when no threshold is set.
 * @property-read array<string, string> $metadata Merchant-defined key-value pairs.
 * @property-read string $name The name of the pool.
 * @property-read int $pending_quantity Count of paid units waiting for a key, expressed as a whole number because fractional quantities are not supported.
 * @property-read bool $public_validation_enabled Whether the pool permits validation without a credential. All keys that have not been removed must have at least 16 characters.
 * @property-read int $removed_quantity Count of keys withdrawn from stock, expressed as a whole number because fractional quantities are not supported.
 * @property-read 'active'|'archived'|string $status Whether the pool is active or archived.
 * @property-read string $updated_at When the pool's version last changed.
 * @property-read int $version Persisted version of this resource's owned state. Expanded resources and external observations can change independently.
 */
class LicenseKeyPool extends \Flint\FlintObject
{
    protected const FIELDS = ['available_quantity', 'created_at', 'held_quantity', 'issued_quantity', 'license_key_pool_id', 'low_stock_threshold', 'metadata', 'name', 'pending_quantity', 'public_validation_enabled', 'removed_quantity', 'status', 'updated_at', 'version'];
    protected const TYPES = [
        'metadata' => ['*' => null],
    ] + parent::TYPES;
}

<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string $device_id Stable identifier of the device.
 * @property-read string|null $hardware_fingerprint Identifier of the physical hardware, compared exactly. Only one active device can hold a fingerprint. Archiving the device releases it, so the field is omitted on archived devices and a new device can register the same hardware.
 * @property-read string|null $location_id The Location the device is assigned to. Omitted when it has none.
 * @property-read string $merchant_id The merchant that owns the device.
 * @property-read array<string, string>|null $metadata Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 * @property-read string $name Name you gave the device.
 * @property-read 'active'|'archived'|string $status Whether the device is in use or retired.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Starts at 1 and goes up with each update and on archive. Send it as `expected_version` to apply an update only if nothing changed.
 */
class Device extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'device_id', 'hardware_fingerprint', 'location_id', 'merchant_id', 'metadata', 'name', 'status', 'updated_at', 'version'];
    protected const TYPES = [
        'metadata' => ['*' => null],
    ] + parent::TYPES;
}

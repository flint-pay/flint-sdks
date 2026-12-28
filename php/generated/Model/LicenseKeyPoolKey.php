<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at When the key was uploaded.
 * @property-read string $key_last4 Last four characters of the uploaded key.
 * @property-read string|null $license_key_id The assigned license ID. Null when the key has not been issued.
 * @property-read string $license_key_pool_id The license key pool ID.
 * @property-read string $license_key_pool_key_id The pool key ID.
 * @property-read 'available'|'held'|'issued'|'removed'|string $status The disposition of the key.
 */
class LicenseKeyPoolKey extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'key_last4', 'license_key_id', 'license_key_pool_id', 'license_key_pool_key_id', 'status'];
}

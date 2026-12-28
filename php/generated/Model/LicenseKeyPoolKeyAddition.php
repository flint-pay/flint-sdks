<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\LicenseKeyPoolKey $license_key_pool_key The key that was created or matched. Its pool may differ from the requested pool.
 * @property-read 'created'|'existing'|string $outcome Whether the key was added or already existed.
 */
class LicenseKeyPoolKeyAddition extends \Flint\FlintObject
{
    protected const FIELDS = ['license_key_pool_key', 'outcome'];
    protected const TYPES = [
        'license_key_pool_key' => \Flint\Model\LicenseKeyPoolKey::class,
    ] + parent::TYPES;
}

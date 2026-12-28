<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\LicenseKeyPoolKey|null $license_key_pool_key The matched pool key. Omitted when the selector did not match a key.
 * @property-read 'removed'|'issued'|'held'|'not_found'|string $outcome The outcome for this selector.
 */
class LicenseKeyPoolKeyRemoval extends \Flint\FlintObject
{
    protected const FIELDS = ['license_key_pool_key', 'outcome'];
    protected const TYPES = [
        'license_key_pool_key' => \Flint\Model\LicenseKeyPoolKey::class,
    ] + parent::TYPES;
}

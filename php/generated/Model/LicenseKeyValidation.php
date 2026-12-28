<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int|null $activation_limit Maximum active installations for the matched key. Null when unlimited. Omitted when no key matches.
 * @property-read int|null $active_activation_count The number of active installations for the matched key, when found.
 * @property-read string|null $expires_at The expiry of the matched key. Null when the key has no expiry. Omitted when no key matches.
 * @property-read 'not_found'|'disabled'|'expired'|'activation_not_found'|string|null $invalid_reason Why the key or activation could not be used.
 * @property-read bool $is_valid Whether the key and any supplied activation are active.
 * @property-read \Flint\Model\LicenseKeyActivation|null $license_key_activation The active installation when the request supplied its ID and it belongs to this key.
 * @property-read string|null $license_key_id The matched license key ID, when found.
 * @property-read string|null $product_id The listed product that the key belongs to, when found.
 * @property-read 'pending'|'active'|'disabled'|'expired'|string|null $status The effective status of the matched key, when found.
 * @property-read string|null $variant_id The variant that the key belongs to, when found.
 */
class LicenseKeyValidation extends \Flint\FlintObject
{
    protected const FIELDS = ['activation_limit', 'active_activation_count', 'expires_at', 'invalid_reason', 'is_valid', 'license_key_activation', 'license_key_id', 'product_id', 'status', 'variant_id'];
    protected const TYPES = [
        'license_key_activation' => \Flint\Model\LicenseKeyActivation::class,
    ] + parent::TYPES;
}

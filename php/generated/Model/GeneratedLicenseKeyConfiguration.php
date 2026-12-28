<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int|null $activation_limit Maximum active devices per key. Null when activations are unlimited.
 * @property-read bool $email_delivery_enabled Whether Flint emails keys to the buyer. Defaults to true.
 * @property-read string|null $key_prefix Prefix shown before each generated key. Null when no prefix is configured.
 * @property-read 'generated'|string $source Source of the license keys.
 * @property-read int|null $validity_period_days Days until expiry, counted from when Flint issues a generated key or assigns a pool key. Null when keys do not expire.
 */
class GeneratedLicenseKeyConfiguration extends \Flint\FlintObject
{
    protected const FIELDS = ['activation_limit', 'email_delivery_enabled', 'key_prefix', 'source', 'validity_period_days'];
}

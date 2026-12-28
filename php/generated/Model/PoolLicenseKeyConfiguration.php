<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int|null $activation_limit Maximum active devices per key. Null when activations are unlimited.
 * @property-read bool $email_delivery_enabled Whether Flint emails keys to the buyer. Defaults to true.
 * @property-read string $license_key_pool_id Active pool in this merchant and environment. Required when source is pool.
 * @property-read 'pool'|string $source Source of the license keys.
 * @property-read int|null $validity_period_days Days until expiry, counted from when Flint issues a generated key or assigns a pool key. Null when keys do not expire.
 */
class PoolLicenseKeyConfiguration extends \Flint\FlintObject
{
    protected const FIELDS = ['activation_limit', 'email_delivery_enabled', 'license_key_pool_id', 'source', 'validity_period_days'];
}

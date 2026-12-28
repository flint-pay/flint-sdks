<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $delivery_rate_callback_id ID of the delivery rate callback that owns the targeted revision or signing key.
 * @property-read string $delivery_rate_callback_signing_key_id ID of the HMAC signing key to fence. It must be the named callback's current or previous key; secret material is never returned.
 * @property-read 'delivery_rate_callback_signing_key' $target_type Fences one current or previous HMAC signing key of the named delivery rate callback.
 */
class DeliveryRevocationTargetDeliveryRateCallbackSigningKey extends \Flint\FlintObject
{
    protected const FIELDS = ['delivery_rate_callback_id', 'delivery_rate_callback_signing_key_id', 'target_type'];
}

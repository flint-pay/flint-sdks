<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $delivery_rate_callback_id ID of the delivery rate callback that owns the targeted revision or signing key.
 * @property-read string $delivery_rate_callback_revision_id ID of the immutable revision to fence. It must belong to delivery_rate_callback_id.
 * @property-read 'delivery_rate_callback_revision' $target_type Fences one immutable revision of the named delivery rate callback.
 */
class DeliveryRevocationTargetDeliveryRateCallbackRevision extends \Flint\FlintObject
{
    protected const FIELDS = ['delivery_rate_callback_id', 'delivery_rate_callback_revision_id', 'target_type'];
}

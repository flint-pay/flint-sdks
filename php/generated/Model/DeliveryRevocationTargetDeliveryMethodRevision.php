<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $delivery_method_id ID of the delivery method that owns the targeted revision.
 * @property-read string $delivery_method_revision_id ID of the immutable revision to fence. It must belong to delivery_method_id.
 * @property-read 'delivery_method_revision' $target_type Fences one immutable revision of the named delivery method.
 */
class DeliveryRevocationTargetDeliveryMethodRevision extends \Flint\FlintObject
{
    protected const FIELDS = ['delivery_method_id', 'delivery_method_revision_id', 'target_type'];
}

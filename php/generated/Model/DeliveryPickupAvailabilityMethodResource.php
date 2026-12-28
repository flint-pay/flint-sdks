<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $delivery_method_id ID of the pickup method.
 * @property-read string $delivery_method_revision_id ID of the method revision that was evaluated.
 */
class DeliveryPickupAvailabilityMethodResource extends \Flint\FlintObject
{
    protected const FIELDS = ['delivery_method_id', 'delivery_method_revision_id'];

    /** @return array{delivery_method_id: string, delivery_method_revision_id: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}

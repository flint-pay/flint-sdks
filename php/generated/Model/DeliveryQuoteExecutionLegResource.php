<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $delivery_execution_leg_id Unique ID of this leg.
 * @property-read string $origin_location_id ID of the Location the items leave from.
 */
class DeliveryQuoteExecutionLegResource extends \Flint\FlintObject
{
    protected const FIELDS = ['delivery_execution_leg_id', 'origin_location_id'];

    /** @return array{delivery_execution_leg_id: string, origin_location_id: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}

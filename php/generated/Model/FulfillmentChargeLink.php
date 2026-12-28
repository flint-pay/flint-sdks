<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $order_charge_id Order charge associated with this fulfillment.
 * @property-read string $order_id Order that owns the referenced charge.
 */
class FulfillmentChargeLink extends \Flint\FlintObject
{
    protected const FIELDS = ['order_charge_id', 'order_id'];

    /** @return array{order_charge_id: string, order_id: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}

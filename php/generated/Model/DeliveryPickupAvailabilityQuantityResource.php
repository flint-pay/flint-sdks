<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $bundle_component_id ID of the bundle component the quantity belongs to. Omitted when the line item is not a bundle.
 * @property-read string $order_id ID of the order that owns this line item. Checkout credentials receive only their own session's order ID.
 * @property-read string $order_line_item_id ID of the order line item.
 * @property-read int $quantity Whole-number quantity; fractional quantities are not supported.
 */
class DeliveryPickupAvailabilityQuantityResource extends \Flint\FlintObject
{
    protected const FIELDS = ['bundle_component_id', 'order_id', 'order_line_item_id', 'quantity'];
}

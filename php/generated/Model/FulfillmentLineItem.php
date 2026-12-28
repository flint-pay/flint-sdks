<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $bundle_component_id Bundle component this row counts, in component units. `null` when the line isn't a bundle component. Look it up in the order line's bundle_components.
 * @property-read list<\Flint\Model\OrderLineItemModifier>|null $modifiers Modifier selections snapshotted from the order line for fulfillment.
 * @property-read string $order_id Order that owns the referenced line item.
 * @property-read string $order_line_item_id Order line whose quantity is allocated to the fulfillment.
 * @property-read int $quantity Whole-number quantity in component units for a bundle component, or line units otherwise; fractional quantities are not supported.
 * @property-read int $refunded_quantity Units on this fulfillment line that the buyer no longer paid for after a refund or order edit. Flint assigns these units to unsent fulfillments in creation order. Zero for sent or ended fulfillments, or when no units on this line were refunded. The count uses component units for bundle components, and fractional quantities are not supported.
 */
class FulfillmentLineItem extends \Flint\FlintObject
{
    protected const FIELDS = ['bundle_component_id', 'modifiers', 'order_id', 'order_line_item_id', 'quantity', 'refunded_quantity'];
    protected const TYPES = [
        'modifiers' => [\Flint\Model\OrderLineItemModifier::class],
    ] + parent::TYPES;
}

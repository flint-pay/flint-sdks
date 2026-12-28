<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $assigned_quantity Whole-number quantity; fractional quantities are not supported. Quantity owned by a non-terminal fulfillment, including a fulfillment on hold.
 * @property-read string|null $bundle_component_id ID of the bundle component these quantities describe. `null` when the line isn't a bundle component.
 * @property-read int $canceled_quantity Whole-number quantity; fractional quantities are not supported. Quantity owned by canceled or no_show fulfillments.
 * @property-read int $failed_quantity Whole-number quantity; fractional quantities are not supported. Quantity owned by failed fulfillments that kept their quantity. When a failed fulfillment releases quantity, its unrefunded units become unassigned again.
 * @property-read int $fulfilled_quantity Whole-number quantity; fractional quantities are not supported. Quantity owned by completed fulfillments.
 * @property-read int $removed_quantity Whole-number quantity; fractional quantities are not supported. Quantity removed by paid-order edits, in line units for a single item or component units for a bundle component. Removed units cannot be assigned to a fulfillment.
 * @property-read int $required_quantity Whole-number quantity; fractional quantities are not supported. Quantity requiring fulfillment, in line units for a single item or component units for a bundle component. Excludes units refunded before handoff and includes units removed by paid-order edits. Equals the sum of the other six quantity fields.
 * @property-read int $unassigned_quantity Whole-number quantity; fractional quantities are not supported. Required quantity still available for assignment to a fulfillment, in any resolution mode. Includes unrefunded units released by a failed fulfillment. Units reserved by pending_order_edit_id's edit can't be assigned until that edit ends.
 */
class OrderLineItemFulfillmentQuantities extends \Flint\FlintObject
{
    protected const FIELDS = ['assigned_quantity', 'bundle_component_id', 'canceled_quantity', 'failed_quantity', 'fulfilled_quantity', 'removed_quantity', 'required_quantity', 'unassigned_quantity'];
}

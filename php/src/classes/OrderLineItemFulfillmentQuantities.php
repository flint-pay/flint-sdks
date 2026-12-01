<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read int $assigned_quantity
 * @property-read string|null $bundle_component_id
 * @property-read int $canceled_quantity
 * @property-read int $failed_quantity
 * @property-read int $fulfilled_quantity
 * @property-read int $removed_quantity
 * @property-read int $required_quantity
 * @property-read int $unassigned_quantity
 * Presence-aware response; omitted optional fields return null. */
final class OrderLineItemFulfillmentQuantities extends Model {
    /** @param array{'assigned_quantity': int, 'bundle_component_id': string|null, 'canceled_quantity': int, 'failed_quantity': int, 'fulfilled_quantity': int, 'removed_quantity': int, 'required_quantity': int, 'unassigned_quantity': int, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('OrderLineItemFulfillmentQuantities')); }
    /** Whole-number quantity; fractional quantities are not supported. Quantity owned by a non-terminal fulfillment, including a fulfillment on hold. Format: int64.
     * @return int
     */
    public function getAssignedQuantity(): int { return $this->get('assigned_quantity'); }
    public function hasAssignedQuantity(): bool { return $this->has('assigned_quantity'); }
    /** ID of the bundle component these quantities describe. `null` when the line isn't a bundle component.
     * @return string|null
     */
    public function getBundleComponentId(): string|null { return $this->get('bundle_component_id'); }
    public function hasBundleComponentId(): bool { return $this->has('bundle_component_id'); }
    /** Whole-number quantity; fractional quantities are not supported. Quantity owned by canceled or no_show fulfillments. Format: int64.
     * @return int
     */
    public function getCanceledQuantity(): int { return $this->get('canceled_quantity'); }
    public function hasCanceledQuantity(): bool { return $this->has('canceled_quantity'); }
    /** Whole-number quantity; fractional quantities are not supported. Quantity owned by failed fulfillments that kept their quantity. When a failed fulfillment releases quantity, its unrefunded units become unassigned again. Format: int64.
     * @return int
     */
    public function getFailedQuantity(): int { return $this->get('failed_quantity'); }
    public function hasFailedQuantity(): bool { return $this->has('failed_quantity'); }
    /** Whole-number quantity; fractional quantities are not supported. Quantity owned by completed fulfillments. Format: int64.
     * @return int
     */
    public function getFulfilledQuantity(): int { return $this->get('fulfilled_quantity'); }
    public function hasFulfilledQuantity(): bool { return $this->has('fulfilled_quantity'); }
    /** Whole-number quantity; fractional quantities are not supported. Quantity removed by paid-order edits, in line units for a single item or component units for a bundle component. Removed units cannot be assigned to a fulfillment. Format: int64.
     * @return int
     */
    public function getRemovedQuantity(): int { return $this->get('removed_quantity'); }
    public function hasRemovedQuantity(): bool { return $this->has('removed_quantity'); }
    /** Whole-number quantity; fractional quantities are not supported. Quantity requiring fulfillment, in line units for a single item or component units for a bundle component. Excludes units refunded before handoff and includes units removed by paid-order edits. Equals the sum of the other six quantity fields. Format: int64.
     * @return int
     */
    public function getRequiredQuantity(): int { return $this->get('required_quantity'); }
    public function hasRequiredQuantity(): bool { return $this->has('required_quantity'); }
    /** Whole-number quantity; fractional quantities are not supported. Required quantity still available for assignment to a fulfillment, in any resolution mode. Includes unrefunded units released by a failed fulfillment. Units reserved by pending_order_edit_id's edit can't be assigned until that edit ends. Format: int64.
     * @return int
     */
    public function getUnassignedQuantity(): int { return $this->get('unassigned_quantity'); }
    public function hasUnassignedQuantity(): bool { return $this->has('unassigned_quantity'); }
}

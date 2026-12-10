<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $automatic_completion_at
 * @property-read ?list<FulfillmentChargeLink> $charges
 * @property-read ?string $completed_at
 * @property-read string $created_at
 * @property-read ?string $customer_id
 * @property-read ?BuyerDigitalFulfillmentDetails $digital_details
 * @property-read ?string $dispatched_at
 * @property-read string $fulfillment_id
 * @property-read list<BuyerFulfillmentLineItem> $line_items
 * @property-read ?BuyerDeliveryFulfillmentDetails $local_delivery_details
 * @property-read string $order_id
 * @property-read ?string $order_number
 * @property-read ?BuyerFulfillmentOutcome $outcome
 * @property-read ?list<BuyerExpandedPackageSummary> $packages
 * @property-read ?string $packed_at
 * @property-read ?string $picked_at
 * @property-read ?PickupFulfillmentDetails $pickup_details
 * @property-read ?FulfillmentRecipient $recipient
 * @property-read string|null $scheduled_start_at
 * @property-read ?ServiceFulfillmentDetails $service_details
 * @property-read ?ShipmentFulfillmentDetails $shipment_details
 * @property-read ?list<BuyerExpandedShipmentSummary> $shipments
 * @property-read string $status
 * @property-read ?string $terminal_at
 * @property-read string $type
 * @property-read string $updated_at
 * @property-read int $version
 * Presence-aware response; omitted optional fields return null. */
final class BuyerFulfillment extends Model {
    /** @param array{'automatic_completion_at'?: string|null, 'charges'?: list<mixed>, 'completed_at'?: string, 'created_at': string, 'customer_id'?: string, 'digital_details'?: mixed, 'dispatched_at'?: string, 'fulfillment_id': string, 'line_items': list<mixed>, 'local_delivery_details'?: mixed, 'order_id': string, 'order_number'?: string, 'outcome'?: mixed, 'packages'?: list<mixed>, 'packed_at'?: string, 'picked_at'?: string, 'pickup_details'?: mixed, 'recipient'?: mixed, 'scheduled_start_at': string|null, 'service_details'?: mixed, 'shipment_details'?: mixed, 'shipments'?: list<mixed>, 'status': string, 'terminal_at'?: string, 'type': string, 'updated_at': string, 'version': int, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('BuyerFulfillment')); }
    /** Earliest time Flint can complete this shipment fulfillment automatically. Null when automatic completion does not apply. A timestamp in the past means the shipment is due for the next hourly run. Format: date-time.
     * @return string|null
     */
    public function getAutomaticCompletionAt(): string|null { return $this->get('automatic_completion_at'); }
    public function hasAutomaticCompletionAt(): bool { return $this->has('automatic_completion_at'); }
    /** Order charges associated with this fulfillment. [] (Value): {@see FulfillmentChargeLink}. Links a fulfillment to an order charge by `order_charge_id`.
     * @return ?list<FulfillmentChargeLink>
     */
    public function getCharges(): ?array { return $this->get('charges'); }
    public function hasCharges(): bool { return $this->has('charges'); }
    /** When the fulfillment was completed. Mirrors the completion time for its type: delivered_at for shipment, local delivery, and digital fulfillments, picked_up_at for pickup, service_details.completed_at for service fulfillments, and the order's paid_at for handovers completed at payment. Omitted until a completion time is recorded. Format: date-time.
     * @return ?string
     */
    public function getCompletedAt(): ?string { return $this->get('completed_at'); }
    public function hasCompletedAt(): bool { return $this->has('completed_at'); }
    /** When the fulfillment was created, in RFC3339 format. Format: date-time.
     * @return string
     */
    public function getCreatedAt(): string { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** Customer receiving this fulfillment, when one is set.
     * @return ?string
     */
    public function getCustomerId(): ?string { return $this->get('customer_id'); }
    public function hasCustomerId(): bool { return $this->has('customer_id'); }
    /** Delivery URL and completion time for a digital fulfillment. Buyer-facing details of a digital fulfillment: when it was delivered and the download link, which is `null` once the buyer no longer has download access.
     * @return ?BuyerDigitalFulfillmentDetails
     */
    public function getDigitalDetails(): ?BuyerDigitalFulfillmentDetails { return $this->get('digital_details'); }
    public function hasDigitalDetails(): bool { return $this->has('digital_details'); }
    /** First time this fulfillment reached dispatched. Format: date-time.
     * @return ?string
     */
    public function getDispatchedAt(): ?string { return $this->get('dispatched_at'); }
    public function hasDispatchedAt(): bool { return $this->has('dispatched_at'); }
    /** Stable identifier of the fulfillment.
     * @return string
     */
    public function getFulfillmentId(): string { return $this->get('fulfillment_id'); }
    public function hasFulfillmentId(): bool { return $this->has('fulfillment_id'); }
    /** Order lines and quantities allocated to this fulfillment. [] (Value): {@see BuyerFulfillmentLineItem}. An order line item and quantity included in a buyer's fulfillment, with the line's modifiers.
     * @return list<BuyerFulfillmentLineItem>
     */
    public function getLineItems(): array { return $this->get('line_items'); }
    public function hasLineItems(): bool { return $this->has('line_items'); }
    /** Courier, delivery window, and handoff details for a local delivery fulfillment. Buyer-facing details of a local delivery fulfillment: courier, timing, and tracking. Some fields are omitted for credentials that don't act for the verified customer.
     * @return ?BuyerDeliveryFulfillmentDetails
     */
    public function getLocalDeliveryDetails(): ?BuyerDeliveryFulfillmentDetails { return $this->get('local_delivery_details'); }
    public function hasLocalDeliveryDetails(): bool { return $this->has('local_delivery_details'); }
    /** Order whose items this fulfillment delivers.
     * @return string
     */
    public function getOrderId(): string { return $this->get('order_id'); }
    public function hasOrderId(): bool { return $this->has('order_id'); }
    /** Human-readable number of the order this fulfillment belongs to. Omitted when the order has no number.
     * @return ?string
     */
    public function getOrderNumber(): ?string { return $this->get('order_number'); }
    public function hasOrderNumber(): bool { return $this->has('order_number'); }
    /** Terminal outcome details. Present exactly when status is no_show. A terminal outcome recorded on a fulfillment, such as a no-show, with its `reason` and when it occurred.
     * @return ?BuyerFulfillmentOutcome
     */
    public function getOutcome(): ?BuyerFulfillmentOutcome { return $this->get('outcome'); }
    public function hasOutcome(): bool { return $this->has('outcome'); }
    /** Packages associated with this fulfillment. [] (Value): {@see BuyerExpandedPackageSummary}. A package on a buyer's fulfillment, with its carrier, status, tracking details, and timestamps. Buyer credentials get no supported actions.
     * @return ?list<BuyerExpandedPackageSummary>
     */
    public function getPackages(): ?array { return $this->get('packages'); }
    public function hasPackages(): bool { return $this->has('packages'); }
    /** First time this fulfillment reached packed. Format: date-time.
     * @return ?string
     */
    public function getPackedAt(): ?string { return $this->get('packed_at'); }
    public function hasPackedAt(): bool { return $this->has('packed_at'); }
    /** First time this fulfillment reached picked. Format: date-time.
     * @return ?string
     */
    public function getPickedAt(): ?string { return $this->get('picked_at'); }
    public function hasPickedAt(): bool { return $this->has('picked_at'); }
    /** Pickup window, pickup mode, and handoff times for a pickup fulfillment. Pickup details. For a pickup that checkout creates, location_name, address, and instructions name the store the buyer chose and the delivery method's pickup instructions. The note the buyer left for the store is in recipient.instructions.
     * @return ?PickupFulfillmentDetails
     */
    public function getPickupDetails(): ?PickupFulfillmentDetails { return $this->get('pickup_details'); }
    public function hasPickupDetails(): bool { return $this->has('pickup_details'); }
    /** Omitted for a checkout session credential that doesn't act for the customer the buyer verified. The recipient of a fulfillment, with name, email, phone, address, and handling instructions.
     * @return ?FulfillmentRecipient
     */
    public function getRecipient(): ?FulfillmentRecipient { return $this->get('recipient'); }
    public function hasRecipient(): bool { return $this->has('recipient'); }
    /** Derived start of the service schedule or pickup, local delivery, or shipment window. Null when no schedule is booked, including digital fulfillments. Details remain the authoritative schedule inputs. Sorting by scheduled_start_at puts nulls first ascending and last descending. Sorting by due_at compares this same value with nulls last ascending and first descending. Ties use fulfillment_id in the same direction. Format: date-time.
     * @return string|null
     */
    public function getScheduledStartAt(): string|null { return $this->get('scheduled_start_at'); }
    public function hasScheduledStartAt(): bool { return $this->has('scheduled_start_at'); }
    /** Schedule and completion details for a service fulfillment. Details of a service fulfillment: the scheduled start and end, timezone, completion time, and notes.
     * @return ?ServiceFulfillmentDetails
     */
    public function getServiceDetails(): ?ServiceFulfillmentDetails { return $this->get('service_details'); }
    public function hasServiceDetails(): bool { return $this->has('service_details'); }
    /** Shipping schedule and ship time for a shipment fulfillment. Present only on shipment fulfillments with at least one value. Details of a shipment fulfillment: the shipping window, timezone, and when the shipment was handed to the carrier.
     * @return ?ShipmentFulfillmentDetails
     */
    public function getShipmentDetails(): ?ShipmentFulfillmentDetails { return $this->get('shipment_details'); }
    public function hasShipmentDetails(): bool { return $this->has('shipment_details'); }
    /** Shipments associated with this fulfillment. [] (Value): {@see BuyerExpandedShipmentSummary}. A buyer-visible shipment summary, with its direction, status, and package count.
     * @return ?list<BuyerExpandedShipmentSummary>
     */
    public function getShipments(): ?array { return $this->get('shipments'); }
    public function hasShipments(): bool { return $this->has('shipments'); }
    /** Buyer-visible fulfillment status. Held fulfillments show their pre-hold status. Value enum: "pending", "in_progress", "ready", "completed", "canceled", "failed", "scheduled", "accepted", "preparing", "picked", "packed", "dispatched", "no_show".
     * @return string
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** When the fulfillment entered a terminal state: completed, canceled, failed, or no_show. This records the state transition; completed_at records completion evidence supplied for the fulfillment. Format: date-time.
     * @return ?string
     */
    public function getTerminalAt(): ?string { return $this->get('terminal_at'); }
    public function hasTerminalAt(): bool { return $this->has('terminal_at'); }
    /** How the items are delivered: shipment, pickup, local delivery, digital delivery, or service. Value enum: "shipment", "pickup", "local_delivery", "digital", "service", "handover".
     * @return string
     */
    public function getType(): string { return $this->get('type'); }
    public function hasType(): bool { return $this->has('type'); }
    /** When the fulfillment was last updated, in RFC3339 format. Format: date-time.
     * @return string
     */
    public function getUpdatedAt(): string { return $this->get('updated_at'); }
    public function hasUpdatedAt(): bool { return $this->has('updated_at'); }
    /** Monotonic fulfillment version for expected_version checks. Format: uint64. minimum: 1.
     * @return int
     */
    public function getVersion(): int { return $this->get('version'); }
    public function hasVersion(): bool { return $this->has('version'); }
}

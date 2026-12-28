<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'consumed'|'released'|'expired'|'reallocated'|'adopted'|'mixed'|null|string|null $closed_reason How the reservation ended. adopted when its remaining held stock moved to a delivery selection. mixed when more than one terminal outcome applied. `null` when the reservation isn't closed.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string|null $expires_at Deadline for held or unconfirmed backordered quantity. While an order payment waits for a buyer action, this is the earlier of the stock hold deadline and the payment attempt deadline. Flint can keep stock held while the payment outcome is uncertain. `null` when no line holds quantity or has unconfirmed backordered quantity.
 * @property-read string|null $idempotency_key The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource.
 * @property-read \Flint\Model\InventoryActionRequired|null $inventory_action_required Present when the claim needs a merchant action before commerce can continue.
 * @property-read string $inventory_reservation_id Unique identifier for this inventory reservation, prefixed `invr_`.
 * @property-read \Flint\Model\InventoryRoutingSource $inventory_routing_source How Flint chooses the Locations that serve the reservation: one fixed Location, an allocation policy, or a specific policy revision.
 * @property-read list<\Flint\Model\InventoryReservationLine> $lines Allocations of the reserved stock, one for each item and Location.
 * @property-read \Flint\Model\InventoryReservationOwnerMerchant|\Flint\Model\InventoryReservationOwnerOrder $owner Who holds the reservation: a `key` you choose, or an order Flint holds the stock for.
 * @property-read string|null $replacement_inventory_reservation_id Set on a reservation whose claim Flint moved when it rerouted an order: the replacement reservation that now holds the quantity named in this reservation's reallocated_quantity.
 * @property-read string|null $source_inventory_reservation_id Set on a replacement reservation: the reservation whose claim Flint moved here when it rerouted an order. This reservation holds the quantity that reservation reports as reallocated_quantity.
 * @property-read 'active'|'closed'|string $status active while any held, committed, or backordered quantity remains; closed once none does.
 * @property-read list<'commit'|'consume'|'release'|string> $supported_actions Actions that can change this reservation now. Empty for a closed reservation and for one Flint holds for an order. Resending targets already applied succeeds in any status. Computed when Flint produced this response or event, so replays and webhooks keep their original value.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version The reservation version. Send it as expected_version to reject a write if the reservation changed.
 */
class InventoryReservation extends \Flint\FlintObject
{
    protected const FIELDS = ['closed_reason', 'created_at', 'expires_at', 'idempotency_key', 'inventory_action_required', 'inventory_reservation_id', 'inventory_routing_source', 'lines', 'owner', 'replacement_inventory_reservation_id', 'source_inventory_reservation_id', 'status', 'supported_actions', 'updated_at', 'version'];
    protected const TYPES = [
        'inventory_action_required' => \Flint\Model\InventoryActionRequired::class,
        'inventory_routing_source' => \Flint\Model\InventoryRoutingSource::class,
        'lines' => [\Flint\Model\InventoryReservationLine::class],
        'owner' => ['type' => ['merchant' => \Flint\Model\InventoryReservationOwnerMerchant::class, 'order' => \Flint\Model\InventoryReservationOwnerOrder::class]],
    ] + parent::TYPES;
}

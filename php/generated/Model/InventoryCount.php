<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $applied_at RFC3339 timestamp.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string|null $idempotency_key The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource.
 * @property-read string $inventory_count_id Unique identifier for this inventory count, prefixed `invc_`.
 * @property-read list<\Flint\Model\InventoryCountLine> $lines Count lines, one for each inventory item being counted.
 * @property-read string $location_id ID of the Location whose stock is counted.
 * @property-read \Flint\Model\InventoryCountObservationProvenance|null $observation_provenance Source system, actor, and time reported with the count's observations.
 * @property-read 'draft'|'applied'|'canceled'|string $status Whether the count is still open. Applying or canceling a `draft` count ends it.
 * @property-read list<'apply'|'cancel'|string> $supported_actions Actions that can change this count now. A draft can be canceled, and applied once every line has an observation. Empty after the count is applied or canceled.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 */
class InventoryCount extends \Flint\FlintObject
{
    protected const FIELDS = ['applied_at', 'created_at', 'idempotency_key', 'inventory_count_id', 'lines', 'location_id', 'observation_provenance', 'status', 'supported_actions', 'updated_at', 'version'];
    protected const TYPES = [
        'lines' => [\Flint\Model\InventoryCountLine::class],
        'observation_provenance' => \Flint\Model\InventoryCountObservationProvenance::class,
    ] + parent::TYPES;
}

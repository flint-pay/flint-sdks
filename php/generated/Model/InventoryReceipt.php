<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string|null $external_actor_id Your identifier for the actor who recorded the event. Don't put secrets in this field.
 * @property-read string|null $idempotency_key The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource.
 * @property-read string $inventory_receipt_id Unique identifier for this inventory receipt, prefixed `invrec_`.
 * @property-read list<\Flint\Model\InventoryReceiptLine> $lines Received lines, each with the item, receiving Location, quantity, and disposition.
 * @property-read string $occurred_at RFC3339 timestamp.
 * @property-read string|null $return_disposition_id ID of the Return disposition this receipt records. Absent when the receipt isn't linked to a Return.
 * @property-read string|null $return_id ID of the Return these units came back on. Absent when the receipt isn't linked to a Return.
 * @property-read \Flint\Model\InventorySourceSystem|null $source_system System the change came from, such as a point-of-sale or warehouse system. `null` when the request named no source system.
 */
class InventoryReceipt extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'external_actor_id', 'idempotency_key', 'inventory_receipt_id', 'lines', 'occurred_at', 'return_disposition_id', 'return_id', 'source_system'];
    protected const TYPES = [
        'lines' => [\Flint\Model\InventoryReceiptLine::class],
        'source_system' => \Flint\Model\InventorySourceSystem::class,
    ] + parent::TYPES;
}

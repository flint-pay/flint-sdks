<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at Time the hold became active.
 * @property-read string|null $display_reason Explanation of the hold suitable for display to the merchant.
 * @property-read string|null $held_by Actor that placed the fulfillment on hold.
 * @property-read 'merchant'|'flint'|string $initiated_by Who placed this hold: merchant for the merchant or its integration, or flint for a Flint payment hold.
 * @property-read 'pending'|'accepted'|'in_progress'|'ready'|'scheduled'|'preparing'|'picked'|'packed'|'dispatched'|string $previous_status Status before this hold. Never on_hold or terminal. Releasing this status hold restores the previous status. Release a separate refund hold afterward if needed.
 * @property-read 'payment_review'|'inventory_issue'|'address_issue'|'customer_request'|'provider_issue'|'scheduling_issue'|'fraud_review'|'other'|string $reason Machine-readable reason fulfillment work is paused.
 * @property-read string|null $reason_notes Additional notes explaining the hold.
 */
class FulfillmentHold extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'display_reason', 'held_by', 'initiated_by', 'previous_status', 'reason', 'reason_notes'];
}

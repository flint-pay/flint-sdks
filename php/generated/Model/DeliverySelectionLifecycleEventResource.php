<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string $delivery_selection_id ID of the selection whose status changed.
 * @property-read string $delivery_selection_lifecycle_event_id ID of this recorded selection status change.
 * @property-read 'replacement_selected'|'buyer_selected'|'payment_started'|'payment_failed_selection_restored'|'payment_settled'|'placed_on_account'|'payment_failed_selection_expired'|'calculation_expired'|'selection_expired'|'selection_not_current'|'dependency_revoked'|'buyer_cleared'|'eligibility_context_refreshed'|'checkout_replaced'|'checkout_terminal'|'order_mutated'|'quote_basis_changed'|'calculation_changed'|string $reason What caused this selection status change.
 * @property-read 'selected'|'locked_for_payment'|'committed'|'superseded'|'expired'|'released'|string $status Selection status after this change. - `selected`: These choices are provisional and can be replaced before payment. - `locked_for_payment`: A payment attempt owns these choices. They are frozen until payment finishes. - `committed`: Payment fixed these choices on the order. - `superseded`: A newer selection replaced these choices. - `expired`: The selection is no longer usable because its deadline passed. - `released`: These choices were withdrawn. Create a new selection before paying for delivery.
 */
class DeliverySelectionLifecycleEventResource extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'delivery_selection_id', 'delivery_selection_lifecycle_event_id', 'reason', 'status'];
}

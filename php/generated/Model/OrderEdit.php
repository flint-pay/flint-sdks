<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\OrderEditLineAddition> $add_line_items Added order lines, in request order, with their quantities and values frozen at creation. Empty when the edit added nothing.
 * @property-read \Flint\Model\Money $added_total_money The cost of the added lines: the sum of add_line_items[].total_money. Zero when the edit added nothing.
 * @property-read \Flint\Model\Money $amount_due_money What the added lines cost beyond the removed value and released charges, tax included, frozen when the edit was created. Zero when the edit had no balance.
 * @property-read string|null $canceled_at When the edit was canceled. `null` when the edit is not canceled.
 * @property-read 'merchant_request'|'expired'|'payment_disputed'|'payment_returned'|null|string|null $cancellation_reason Why the edit was canceled. `null` when the edit is not canceled.
 * @property-read list<\Flint\Model\OrderEditChargeRefund> $charge_refunds Charges released by this edit, frozen at creation. Empty when no charges were released.
 * @property-read string|null $completed_at When the item changes were applied to the order. `null` when the edit is pending or canceled.
 * @property-read string $created_at When the edit was created.
 * @property-read string|null $expires_at When Flint cancels the edit if the balance isn't paid. `null` when the edit never had a balance.
 * @property-read string|null $note Internal merchant note. Omitted from buyer and webhook payloads and refund messages.
 * @property-read string $order_edit_id Stable ID of this order edit.
 * @property-read string $order_id The order this edit belongs to.
 * @property-read string|null $payment_intent_id The payment intent that collects amount_due_money. Confirm it to pay the balance. `null` when the edit has no balance, and for a moment while Flint is still creating it.
 * @property-read 'duplicate'|'fraudulent'|'requested_by_customer'|'defective_product'|'wrong_item_shipped'|'never_received'|'not_as_described'|'arrived_too_late'|'customer_changed_mind'|'better_price_found'|'accidental_order'|'other'|'out_of_stock'|string|null $reason Reason for the edit and its refund.
 * @property-read list<string> $refund_ids Refunds created for this edit. Empty when no refund is needed or processing has not created it yet.
 * @property-read \Flint\Model\Money $refund_money Money to refund after the removed value and released charges pay for added lines. May be zero; an edit with no refund money creates no refund.
 * @property-read list<\Flint\Model\OrderEditLineRemoval> $remove_line_items Removed units and their refund amounts frozen at creation.
 * @property-read \Flint\Model\Money $removed_total_money The value of the removed units: the sum of remove_line_items[].total_money.
 * @property-read 'pending'|'completed'|'canceled'|string $status Pending while waiting for a balance payment, completed once the item changes are applied, or canceled when it ends without changing the order. Refund processing has its own status on each refund.
 * @property-read list<'cancel'|'retry'|string> $supported_actions Contains cancel while pending and the payment is neither processing nor succeeded. Contains retry when unrefunded_money is positive and no linked refund is pending. Empty while Flint is still processing the original refund before any linked refund exists; retry becomes available if that processing ends without a refund. Independent of caller permissions.
 * @property-read \Flint\Model\Money $unrefunded_money Frozen refund money not covered by pending or succeeded allocations from refunds linked to this edit. Failed allocations do not reduce it.
 * @property-read int $version The counter advances when status, payment_intent_id, completed_at, canceled_at or cancellation_reason change.
 */
class OrderEdit extends \Flint\FlintObject
{
    protected const FIELDS = ['add_line_items', 'added_total_money', 'amount_due_money', 'canceled_at', 'cancellation_reason', 'charge_refunds', 'completed_at', 'created_at', 'expires_at', 'note', 'order_edit_id', 'order_id', 'payment_intent_id', 'reason', 'refund_ids', 'refund_money', 'remove_line_items', 'removed_total_money', 'status', 'supported_actions', 'unrefunded_money', 'version'];
    protected const TYPES = [
        'add_line_items' => [\Flint\Model\OrderEditLineAddition::class],
        'added_total_money' => \Flint\Model\Money::class,
        'amount_due_money' => \Flint\Model\Money::class,
        'charge_refunds' => [\Flint\Model\OrderEditChargeRefund::class],
        'refund_money' => \Flint\Model\Money::class,
        'remove_line_items' => [\Flint\Model\OrderEditLineRemoval::class],
        'removed_total_money' => \Flint\Model\Money::class,
        'unrefunded_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

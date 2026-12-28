<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\CheckoutBuyerContact|null $buyer_contact Buyer contact recorded on the order, including guest contact when retained. Omitted when the order has no recorded contact.
 * @property-read string|null $closed_at When the order last closed. Present exactly when status is closed.
 * @property-read 'invoice_voided'|'paid'|'closed_by_merchant'|'checkout_expired'|'written_off'|'superseded'|'return_resolution_canceled'|'other'|string|null $closed_reason Why the order closed. Present exactly when status is closed. Flint returns other for an unrecognized reason and may add new values.
 * @property-read string|null $created_at When the order was created, in RFC3339 format.
 * @property-read string|null $customer_id Customer associated with the order, when one is set.
 * @property-read list<\Flint\Model\DeferredPromotion> $deferred_promotions Promotions accepted at subscription signup. They attach when the subscription is provisioned and first discount its first charged cycle. They do not discount this order and are separate from discounts and order totals. Always present; empty when no promotions are deferred.
 * @property-read 'not_fulfilled'|'partially_fulfilled'|'fulfilled'|'canceled'|'not_applicable'|'closed'|string|null $fulfillment_status Aggregate progress across the order's fulfillment quantities. Units refunded before handoff are no longer required.
 * @property-read string|null $governing_delivery_selection_id ID of the delivery selection that governs this order. Null when no selection governs the order.
 * @property-read bool $is_on_payment_terms Whether the order is on payment terms: its invoice is issued, has a balance, and was due after the day it was issued. Fulfillment does not wait for payment while this is true. It follows the invoice, so it changes without advancing the order's `version`. `false` for an order with no invoice, a draft or voided invoice, an invoice due on receipt, and an invoice that is paid, credited or written off.
 * @property-read string $order_id Stable identifier of the expanded order.
 * @property-read string|null $order_number Human-readable order number for receipts and merchant reference.
 * @property-read string|null $paid_at When the current paid state began, including a final capture that releases the remaining balance. A reversal that reopens the order clears this timestamp. `null` when `payment_status` isn't `paid`, including an order whose balance was written off without being paid.
 * @property-read list<string>|null $payment_intent_ids Payment intents associated with the order.
 * @property-read 'unpaid'|'partially_paid'|'paid'|string $payment_status Collection progress. Reversing a recorded invoice payment can move this back to unpaid or partially_paid. An invoice write-off also completes collection without receiving the written-off amount.
 * @property-read string|null $placed_on_account_at When the buyer placed this order on account at checkout. Null when it was not placed on account.
 * @property-read \Flint\Model\PricingAmounts $pricing_amounts Order totals before accounting for collected payments and refunds.
 * @property-read 'none'|'partially_refunded'|'refunded'|string $refund_status Refund progress for collected money. Refunds with `reason` `payment_returned` return money the order never received and don't count.
 * @property-read \Flint\Model\OrderSettlementAmounts $settlement_amounts Payments, refunds, credits, and amounts still owed for the order.
 * @property-read 'open'|'closed'|string $status Whether the order still accepts changes and new payments. An order closed as paid reopens if reversing a recorded invoice payment leaves an outstanding order balance. Refunds, fulfillment, disputes, returns, and metadata or note edits continue on a closed order.
 * @property-read list<'close'|'pay'|'resolve_inventory_exception'|string>|null $supported_actions Lifecycle actions Flint accepts on the order now, independent of permissions. Always present with merchant credentials.
 * @property-read string|null $updated_at When the order was last updated, in RFC3339 format.
 */
class ExpandedOrderSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['buyer_contact', 'closed_at', 'closed_reason', 'created_at', 'customer_id', 'deferred_promotions', 'fulfillment_status', 'governing_delivery_selection_id', 'is_on_payment_terms', 'order_id', 'order_number', 'paid_at', 'payment_intent_ids', 'payment_status', 'placed_on_account_at', 'pricing_amounts', 'refund_status', 'settlement_amounts', 'status', 'supported_actions', 'updated_at'];
    protected const TYPES = [
        'buyer_contact' => \Flint\Model\CheckoutBuyerContact::class,
        'deferred_promotions' => [\Flint\Model\DeferredPromotion::class],
        'pricing_amounts' => \Flint\Model\PricingAmounts::class,
        'settlement_amounts' => \Flint\Model\OrderSettlementAmounts::class,
    ] + parent::TYPES;
}

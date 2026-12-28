<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'created'|'dispute_opened'|'dispute_closed'|'line_item_added'|'line_item_updated'|'line_item_removed'|'discount_applied'|'discount_removed'|'tax_updated'|'requested_tip_added'|'requested_tip_updated'|'requested_tip_removed'|'charge_added'|'charge_updated'|'charge_removed'|'charge_fulfillment_updated'|'order_edited'|'payment_review_opened'|'payment_review_closed'|'order_updated'|'customer_prices_applied'|'placed_on_account'|'adjustment'|'closed'|'payment'|'payment_failed'|'refund'|'refund_failed'|'checkout_session_created'|'checkout_session_expired'|'checkout_session_invalidated'|'fulfillment_created'|'fulfillment_updated'|'fulfillment_state_changed'|string|null $activity_type The action recorded on the order. Omitted when the activity type cannot be identified. Clients must accept values added in future releases.
 * @property-read \Flint\Model\PaymentActivityActor|null $actor The merchant identity recorded for this activity. Omitted for activities recorded from a change outside Flint, when no identity is recorded, or when the caller is a buyer.
 * @property-read \Flint\Model\SignedMoney $balance_delta_money Signed change this row made to the order balance: running_balance_money minus the balance before the row. Rows that do not change the balance, such as payment_failed, refund_failed, and most refund rows, have amount 0. A payment or refund amount is on the referenced resource. Do not sum activity deltas to compute the order balance.
 * @property-read string|null $checkout_session_id Related checkout session when activity_type points at checkout session lifecycle.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string $description Human-readable Flint description. Provider-specific raw statuses and failure values are not exposed here.
 * @property-read string|null $dispute_id Related Flint dispute, prefixed du_, for dispute_opened and dispute_closed activities. Omitted for other activities. Dispute activities do not change the order balance. Merchant reads only. Buyer activity lists omit it.
 * @property-read string|null $fulfillment_id Related fulfillment for a fulfillment_created, fulfillment_updated, or fulfillment_state_changed activity. Omitted when the row does not identify one fulfillment.
 * @property-read string $order_activity_id Unique identifier for this activity, prefixed oact_.
 * @property-read string|null $order_charge_id Related charge for a charge_added, charge_updated, charge_removed, or charge_fulfillment_updated activity. Omitted when the row does not identify one charge.
 * @property-read string|null $order_discount_id Related discount for a discount_applied or discount_removed activity. Omitted when the row does not identify one discount.
 * @property-read string $order_id Order that owns this record or its referenced line item and charge.
 * @property-read string|null $order_line_item_id Related line item for a line_item_added, line_item_updated, or line_item_removed activity. Omitted when the row does not identify one line item.
 * @property-read string|null $order_tip_id Related requested tip for a requested_tip_added, requested_tip_updated, or requested_tip_removed activity. Omitted when the row does not identify one tip.
 * @property-read 'provider_dashboard'|string|null $origin `provider_dashboard` for a capture, cancellation, or refund recorded from a change outside Flint. Omitted for other activities.
 * @property-read string|null $payment_intent_id Related payment intent when activity_type points at a payment attempt or payment outcome.
 * @property-read \Flint\Model\Money|null $payment_money Money collected by a payment that included an invoice late fee. Omitted for other activity rows.
 * @property-read string|null $payment_review_id Payment review recorded by this row. Omitted for activities unrelated to payment reviews.
 * @property-read 'expired_or_canceled_card'|'lost_or_stolen_card'|'insufficient_funds'|'insufficient_available_balance'|'declined'|'merchant_request'|'payment_disputed'|'already_refunded'|'amount_exceeds_refundable'|'refund_abandoned'|'payment_refund_failed'|'payment_refund_not_attempted'|'refund_failed'|string|null $refund_failure_reason Flint's failure reason for a refund_failed activity, when recorded. Merchant reads only. Buyer activity lists omit it. Read the refund for the authoritative outcome.
 * @property-read string|null $refund_id Related refund when activity_type points at a refund outcome. Read the refund for the authoritative outcome.
 * @property-read \Flint\Model\SignedMoney $running_balance_money Signed order balance just after this row: settlement_amounts.outstanding_money minus settlement_amounts.overpaid_money at that moment, negative when the order is overpaid. This is context for reading the log, not a reconciliation ledger.
 */
class OrderActivity extends \Flint\FlintObject
{
    protected const FIELDS = ['activity_type', 'actor', 'balance_delta_money', 'checkout_session_id', 'created_at', 'description', 'dispute_id', 'fulfillment_id', 'order_activity_id', 'order_charge_id', 'order_discount_id', 'order_id', 'order_line_item_id', 'order_tip_id', 'origin', 'payment_intent_id', 'payment_money', 'payment_review_id', 'refund_failure_reason', 'refund_id', 'running_balance_money'];
    protected const TYPES = [
        'actor' => \Flint\Model\PaymentActivityActor::class,
        'balance_delta_money' => \Flint\Model\SignedMoney::class,
        'payment_money' => \Flint\Model\Money::class,
        'running_balance_money' => \Flint\Model\SignedMoney::class,
    ] + parent::TYPES;
}

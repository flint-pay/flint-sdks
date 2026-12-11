<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?string $activity_type
 * @property-read ?PaymentActivityActor $actor
 * @property-read SignedMoney $balance_delta_money
 * @property-read ?string $checkout_session_id
 * @property-read string $created_at
 * @property-read string $description
 * @property-read ?string $dispute_id
 * @property-read ?string $fulfillment_id
 * @property-read string $order_activity_id
 * @property-read ?string $order_charge_id
 * @property-read ?string $order_discount_id
 * @property-read string $order_id
 * @property-read ?string $order_line_item_id
 * @property-read ?string $order_tip_id
 * @property-read ?string $origin
 * @property-read ?string $payment_intent_id
 * @property-read ?MoneyValue $payment_money
 * @property-read ?string $payment_review_id
 * @property-read ?string $refund_failure_reason
 * @property-read ?string $refund_id
 * @property-read SignedMoney $running_balance_money
 * Presence-aware response; omitted optional fields return null. */
final class OrderActivity extends Model {
    /** @param array{'activity_type'?: string, 'actor'?: mixed, 'balance_delta_money': mixed, 'checkout_session_id'?: string, 'created_at': string, 'description': string, 'dispute_id'?: string, 'fulfillment_id'?: string, 'order_activity_id': string, 'order_charge_id'?: string, 'order_discount_id'?: string, 'order_id': string, 'order_line_item_id'?: string, 'order_tip_id'?: string, 'origin'?: string, 'payment_intent_id'?: string, 'payment_money'?: mixed, 'payment_review_id'?: string, 'refund_failure_reason'?: string, 'refund_id'?: string, 'running_balance_money': mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('OrderActivity')); }
    /** The action recorded on the order. Omitted when the activity type cannot be identified. Clients must accept values added in future releases. Value enum: "created", "dispute_opened", "dispute_closed", "line_item_added", "line_item_updated", "line_item_removed", "discount_applied", "discount_removed", "tax_updated", "requested_tip_added", "requested_tip_updated", "requested_tip_removed", "charge_added", "charge_updated", "charge_removed", "charge_fulfillment_updated", "order_edited", "payment_review_opened", "payment_review_closed", "order_updated", "customer_prices_applied", "placed_on_account", "adjustment", "closed", "payment", "payment_failed", "refund", "refund_failed", "checkout_session_created", "checkout_session_expired", "checkout_session_invalidated", "fulfillment_created", "fulfillment_updated", "fulfillment_state_changed".
     * @return ?string
     */
    public function getActivityType(): ?string { return $this->get('activity_type'); }
    public function hasActivityType(): bool { return $this->has('activity_type'); }
    /** The merchant identity recorded for this activity. Omitted for activities recorded from a change outside Flint, when no identity is recorded, or when the caller is a buyer. The teammate, API key, or app that initiated the action.
     * @return ?PaymentActivityActor
     */
    public function getActor(): ?PaymentActivityActor { return $this->get('actor'); }
    public function hasActor(): bool { return $this->has('actor'); }
    /** Signed change this row made to the order balance: running_balance_money minus the balance before the row. Rows that do not change the balance, such as payment_failed, refund_failed, and most refund rows, have amount 0. A payment or refund amount is on the referenced resource. Do not sum activity deltas to compute the order balance. Signed monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return SignedMoney
     */
    public function getBalanceDeltaMoney(): SignedMoney { return $this->get('balance_delta_money'); }
    public function hasBalanceDeltaMoney(): bool { return $this->has('balance_delta_money'); }
    /** Related checkout session when activity_type points at checkout session lifecycle.
     * @return ?string
     */
    public function getCheckoutSessionId(): ?string { return $this->get('checkout_session_id'); }
    public function hasCheckoutSessionId(): bool { return $this->has('checkout_session_id'); }
    /** RFC3339 timestamp. Format: date-time.
     * @return string
     */
    public function getCreatedAt(): string { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** Human-readable Flint description. Provider-specific raw statuses and failure values are not exposed here.
     * @return string
     */
    public function getDescription(): string { return $this->get('description'); }
    public function hasDescription(): bool { return $this->has('description'); }
    /** Related Flint dispute, prefixed du_, for dispute_opened and dispute_closed activities. Omitted for other activities. Dispute activities do not change the order balance. Merchant reads only. Buyer activity lists omit it.
     * @return ?string
     */
    public function getDisputeId(): ?string { return $this->get('dispute_id'); }
    public function hasDisputeId(): bool { return $this->has('dispute_id'); }
    /** Related fulfillment for a fulfillment_created, fulfillment_updated, or fulfillment_state_changed activity. Omitted when the row does not identify one fulfillment.
     * @return ?string
     */
    public function getFulfillmentId(): ?string { return $this->get('fulfillment_id'); }
    public function hasFulfillmentId(): bool { return $this->has('fulfillment_id'); }
    /** Unique identifier for this activity, prefixed oact_.
     * @return string
     */
    public function getOrderActivityId(): string { return $this->get('order_activity_id'); }
    public function hasOrderActivityId(): bool { return $this->has('order_activity_id'); }
    /** Related charge for a charge_added, charge_updated, charge_removed, or charge_fulfillment_updated activity. Omitted when the row does not identify one charge.
     * @return ?string
     */
    public function getOrderChargeId(): ?string { return $this->get('order_charge_id'); }
    public function hasOrderChargeId(): bool { return $this->has('order_charge_id'); }
    /** Related discount for a discount_applied or discount_removed activity. Omitted when the row does not identify one discount.
     * @return ?string
     */
    public function getOrderDiscountId(): ?string { return $this->get('order_discount_id'); }
    public function hasOrderDiscountId(): bool { return $this->has('order_discount_id'); }
    /** Order that owns this record or its referenced line item and charge.
     * @return string
     */
    public function getOrderId(): string { return $this->get('order_id'); }
    public function hasOrderId(): bool { return $this->has('order_id'); }
    /** Related line item for a line_item_added, line_item_updated, or line_item_removed activity. Omitted when the row does not identify one line item.
     * @return ?string
     */
    public function getOrderLineItemId(): ?string { return $this->get('order_line_item_id'); }
    public function hasOrderLineItemId(): bool { return $this->has('order_line_item_id'); }
    /** Related requested tip for a requested_tip_added, requested_tip_updated, or requested_tip_removed activity. Omitted when the row does not identify one tip.
     * @return ?string
     */
    public function getOrderTipId(): ?string { return $this->get('order_tip_id'); }
    public function hasOrderTipId(): bool { return $this->has('order_tip_id'); }
    /** `provider_dashboard` for a capture, cancellation, or refund recorded from a change outside Flint. Omitted for other activities. Value enum: "provider_dashboard".
     * @return ?string
     */
    public function getOrigin(): ?string { return $this->get('origin'); }
    public function hasOrigin(): bool { return $this->has('origin'); }
    /** Related payment intent when activity_type points at a payment attempt or payment outcome.
     * @return ?string
     */
    public function getPaymentIntentId(): ?string { return $this->get('payment_intent_id'); }
    public function hasPaymentIntentId(): bool { return $this->has('payment_intent_id'); }
    /** Money collected by a payment that included an invoice late fee. Omitted for other activity rows. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?MoneyValue
     */
    public function getPaymentMoney(): ?MoneyValue { return $this->get('payment_money'); }
    public function hasPaymentMoney(): bool { return $this->has('payment_money'); }
    /** Payment review recorded by this row. Omitted for activities unrelated to payment reviews.
     * @return ?string
     */
    public function getPaymentReviewId(): ?string { return $this->get('payment_review_id'); }
    public function hasPaymentReviewId(): bool { return $this->has('payment_review_id'); }
    /** Flint's failure reason for a refund_failed activity, when recorded. Merchant reads only. Buyer activity lists omit it. Read the refund for the authoritative outcome. Value enum: "expired_or_canceled_card", "lost_or_stolen_card", "insufficient_funds", "insufficient_available_balance", "declined", "merchant_request", "payment_disputed", "already_refunded", "amount_exceeds_refundable", "refund_abandoned", "payment_refund_failed", "payment_refund_not_attempted", "refund_failed".
     * @return ?string
     */
    public function getRefundFailureReason(): ?string { return $this->get('refund_failure_reason'); }
    public function hasRefundFailureReason(): bool { return $this->has('refund_failure_reason'); }
    /** Related refund when activity_type points at a refund outcome. Read the refund for the authoritative outcome.
     * @return ?string
     */
    public function getRefundId(): ?string { return $this->get('refund_id'); }
    public function hasRefundId(): bool { return $this->has('refund_id'); }
    /** Signed order balance just after this row: settlement_amounts.outstanding_money minus settlement_amounts.overpaid_money at that moment, negative when the order is overpaid. This is context for reading the log, not a reconciliation ledger. Signed monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return SignedMoney
     */
    public function getRunningBalanceMoney(): SignedMoney { return $this->get('running_balance_money'); }
    public function hasRunningBalanceMoney(): bool { return $this->has('running_balance_money'); }
}

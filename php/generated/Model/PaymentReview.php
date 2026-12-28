<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $closed_at RFC3339 timestamp. `null` when the review isn't closed.
 * @property-read \Flint\Model\ResourceReference|null $closed_by The credential that closed this payment review. Null when Flint closed it.
 * @property-read 'approved'|'declined'|'refunded'|'disputed'|'payment_canceled'|'expired'|null|string|null $closed_reason How the review was resolved. `null` when the review isn't closed.
 * @property-read \Flint\Model\ExpandedCustomerSummary|null $customer Present only when `expand` includes `customer`; `null` when expanded and there is no related customer.
 * @property-read string|null $customer_id ID of the customer the payment was made for. `null` when the payment has no customer.
 * @property-read string|null $ip_address The buyer's IP address recorded for the payment when it was confirmed. `null` when no buyer IP address was supplied for the payment.
 * @property-read \Flint\Model\PaymentReviewResolutionFailure|null $last_resolution_failure The most recent resolution attempt that failed. Set when a decline's refund failed and the review reopened. Null when no attempt has failed.
 * @property-read string $matched_risk_rule_id ID of the risk rule with the review action that opened this review.
 * @property-read string $opened_at RFC3339 timestamp.
 * @property-read 'rule'|string $opened_reason Why Flint opened the review.
 * @property-read \Flint\Model\ExpandedOrderSummary|null $order Present only when `expand` includes `order`; `null` when expanded and there is no related order.
 * @property-read string|null $order_id ID of the order the payment belongs to. `null` when the payment doesn't belong to an order.
 * @property-read 'checkout'|'payment_link'|'shop'|'invoice'|'subscription_initial'|'subscription_renewal'|'virtual_terminal'|'api'|string $payment_flow How the reviewed payment was started.
 * @property-read \Flint\Model\ExpandedPaymentIntentSummary|null $payment_intent Present only when `expand` includes `payment_intent`; `null` when expanded and there is no related payment intent.
 * @property-read string $payment_intent_id ID of the payment intent under review.
 * @property-read string $payment_review_id Unique identifier for this payment review, prefixed `rev_`.
 * @property-read \Flint\Model\PaymentReviewPaymentSummary $payment_summary A snapshot of the payment as it was when the review opened.
 * @property-read 'approve'|'decline'|'expire'|null|string|null $pending_action The decision being carried out. `null` when status isn't resolving.
 * @property-read string|null $refund_id The refund created when the payment was declined. It can be set while status is resolving, before the refund finishes and the review closes. `null` when no refund exists for the review, including after a decline that needed none or when the review is open.
 * @property-read \Flint\Model\Money|null $refunded_money Refunded amount for this review. Null when no refund is recorded.
 * @property-read string|null $resolution_started_at RFC3339 timestamp. `null` when nobody has started approving or declining the review and Flint hasn't started expiring it.
 * @property-read \Flint\Model\ResourceReference|null $resolution_started_by The credential that started resolving this payment review, retained after closure. Null when no resolution has started or Flint started it.
 * @property-read \Flint\Model\PaymentReviewRisk $risk The payment's risk level and score when the review opened.
 * @property-read 'open'|'resolving'|'closed'|string $status Where the review is in its lifecycle.
 * @property-read list<'approve'|'decline'|string> $supported_actions Lifecycle actions accepted in the current stored review state. An action remains listed while it is processing or can be repeated without changing the result.
 * @property-read string $updated_at RFC3339 timestamp.
 */
class PaymentReview extends \Flint\FlintObject
{
    protected const FIELDS = ['closed_at', 'closed_by', 'closed_reason', 'customer', 'customer_id', 'ip_address', 'last_resolution_failure', 'matched_risk_rule_id', 'opened_at', 'opened_reason', 'order', 'order_id', 'payment_flow', 'payment_intent', 'payment_intent_id', 'payment_review_id', 'payment_summary', 'pending_action', 'refund_id', 'refunded_money', 'resolution_started_at', 'resolution_started_by', 'risk', 'status', 'supported_actions', 'updated_at'];
    protected const TYPES = [
        'closed_by' => \Flint\Model\ResourceReference::class,
        'customer' => \Flint\Model\ExpandedCustomerSummary::class,
        'last_resolution_failure' => \Flint\Model\PaymentReviewResolutionFailure::class,
        'order' => \Flint\Model\ExpandedOrderSummary::class,
        'payment_intent' => \Flint\Model\ExpandedPaymentIntentSummary::class,
        'payment_summary' => \Flint\Model\PaymentReviewPaymentSummary::class,
        'refunded_money' => \Flint\Model\Money::class,
        'resolution_started_by' => \Flint\Model\ResourceReference::class,
        'risk' => \Flint\Model\PaymentReviewRisk::class,
    ] + parent::TYPES;
}

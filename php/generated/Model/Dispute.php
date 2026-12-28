<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money Amount in dispute. For a chargeback, this amount left your balance when the case opened; an inquiry moves no money.
 * @property-read bool $can_respond_with_evidence Whether Flint supports submitting evidence for this open dispute. It turns false when the dispute closes. Use is_action_required to know whether a response is needed now.
 * @property-read 'inquiry'|'chargeback'|'compliance'|'resolution'|'block'|'other'|'bank_return'|string $case_type Kind of case the card network or bank opened. `status` and `is_action_required` say whether a response is needed.
 * @property-read 'merchant_accepted'|string|null $closed_reason Why the dispute closed, when Flint recorded the cause. Absent when Flint has no confirmed closure reason.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read \Flint\Model\ExpandedCustomerSummary|null $customer Present only when `expand` includes `customer`; `null` when expanded and there is no related customer.
 * @property-read string|null $customer_id The customer on the disputed payment. Absent when the payment has none.
 * @property-read string $dispute_id Stable identifier of the dispute.
 * @property-read string|null $evidence_due_at Deadline for submitting evidence. Respond before it when is_action_required is true. `null` when the dispute has no response window, such as a bank return or a case your processor gave no deadline for.
 * @property-read int $evidence_submission_count How many times evidence was submitted for this dispute. 0 until you submit.
 * @property-read string|null $fraud_warning_id The fraud warning the card network sent for this payment before the dispute. Absent when there was none.
 * @property-read bool $has_evidence Whether evidence is saved for this dispute, submitted or not. In test mode this includes an unsubmitted draft Flint saves when the dispute first needs a response, so it doesn't mean someone started a response. evidence_submission_count says whether evidence was submitted.
 * @property-read bool $is_action_required True when status is needs_response or inquiry_needs_response and the response window is open. When response_unavailable_reason is managed_externally, the merchant responds in the payment provider's dashboard before evidence_due_at. Evaluated when the dispute is read; in a webhook payload, as of when Flint recorded the change. It turns false once evidence_due_at has passed, with no event.
 * @property-read bool $is_evidence_deadline_passed Whether evidence_due_at has passed on a dispute that had a response window, including after the dispute closes. False when the dispute never had one (no deadline, or a bank return). Evaluated when the dispute is read; in a webhook payload, as of when Flint recorded the change. It turns true once evidence_due_at has passed, with no event.
 * @property-read string $merchant_id ID of the merchant this resource belongs to.
 * @property-read string|null $network_reason_code Opaque reason code assigned by the card network. Read it with the disputed payment's card brand; codes differ by network. `null` when the network supplied no code or the supplied code has an unsupported shape.
 * @property-read \Flint\Model\ExpandedOrderSummary|null $order Present only when `expand` includes `order`; `null` when expanded and there is no related order.
 * @property-read string|null $order_id ID of the order the disputed payment was for. Absent when Flint can't link the dispute to an order.
 * @property-read 'flint'|'provider_dashboard'|'imported'|string $origin Always `flint`. Flint recorded this dispute on a payment it created.
 * @property-read \Flint\Model\ExpandedPaymentIntentSummary|null $payment_intent Present only when `expand` includes `payment_intent`; `null` when expanded and there is no related payment intent.
 * @property-read string|null $payment_intent_id ID of the payment intent that took the disputed payment. Absent when Flint can't link the dispute to a payment intent.
 * @property-read 'card'|'apple_pay'|'google_pay'|'affirm'|'ach_debit'|null|string|null $payment_option How the buyer paid for the disputed payment. `null` when Flint hasn't linked the dispute to a payment intent that records a payment option.
 * @property-read 'fraudulent'|'unrecognized'|'duplicate'|'product_not_received'|'product_not_as_described'|'refund_not_processed'|'subscription_canceled'|'noncompliant'|'insufficient_funds'|'debit_not_authorized'|'bank_account_not_found'|'other'|string $reason Why the payment was disputed. A reason Flint doesn't recognize is `other`.
 * @property-read list<'customer_details'|'customer_communication'|'customer_signature'|'receipt'|'shipping_documentation'|'service_documentation'|'access_activity_log'|'product_description'|'refund_policy'|'duplicate_charge_documentation'|'cancellation_policy'|string> $recommended_evidence_types Evidence types that usually answer this reason, chosen by Flint, most useful first. Use the ones that fit what you sold. Empty when Flint has no recommendation, including bank returns. Chosen from the stored reason and case_type; in a webhook, frozen when Flint records the change.
 * @property-read 'bank_return_not_contestable'|'response_window_unavailable'|'managed_externally'|string|null $response_unavailable_reason Why a response is unavailable when can_respond_with_evidence is false. Absent when no reason is reported. response_window_unavailable means no evidence deadline was supplied. managed_externally means the merchant responds in the payment provider's dashboard.
 * @property-read list<\Flint\Model\SplitReversalReference>|null $split_reversals Fixed seller allocations on the payment, each naming its payment split and reversal. Present only when the payment has splits; an empty array means no seller share was allocated. Read PaymentSplit.reversals for status, shortfall, and reinstated amounts.
 * @property-read 'inquiry_needs_response'|'inquiry_under_review'|'inquiry_closed'|'needs_response'|'under_review'|'won'|'lost'|'prevented'|'other'|string $status Where the dispute stands. `needs_response` and `inquiry_needs_response` ask you to respond; `inquiry_closed`, `won`, `lost`, and `prevented` are final.
 * @property-read string|null $status_changed_at Recorded time of the current status. On first observation this is the dispute creation time. Later status changes use the provider event time when available, or the time Flint observed the change. This may not be the exact decision or submission time.
 * @property-read list<'accept'|string> $supported_actions Lifecycle actions Flint accepts now. Evaluated when the dispute is read; in a webhook payload, as of when Flint recorded the change. It turns empty once evidence_due_at has passed, with no event.
 * @property-read string $updated_at RFC3339 timestamp.
 */
class Dispute extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'can_respond_with_evidence', 'case_type', 'closed_reason', 'created_at', 'customer', 'customer_id', 'dispute_id', 'evidence_due_at', 'evidence_submission_count', 'fraud_warning_id', 'has_evidence', 'is_action_required', 'is_evidence_deadline_passed', 'merchant_id', 'network_reason_code', 'order', 'order_id', 'origin', 'payment_intent', 'payment_intent_id', 'payment_option', 'reason', 'recommended_evidence_types', 'response_unavailable_reason', 'split_reversals', 'status', 'status_changed_at', 'supported_actions', 'updated_at'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'customer' => \Flint\Model\ExpandedCustomerSummary::class,
        'order' => \Flint\Model\ExpandedOrderSummary::class,
        'payment_intent' => \Flint\Model\ExpandedPaymentIntentSummary::class,
        'split_reversals' => [\Flint\Model\SplitReversalReference::class],
    ] + parent::TYPES;
}

<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money The amount requested from the buyer, including any tip_money. Capturing doesn't change it: after a partial capture it still shows the requested amount, and captured_money shows what was collected.
 * @property-read string|null $authorization_expires_at When the hold lapses if it hasn't been collected: the earlier of the payment provider's deadline and any guarantee for reserved resources. Omitted until a hold is placed.
 * @property-read string|null $authorized_at When the processor authorized the payment. Absent until then.
 * @property-read \Flint\Model\Money|null $authorized_money The amount the processor authorized. It always equals amount_money and doesn't change once set, even when a capture collects more. On a payment intent canceled with cancellation_reason payment_returned, it equals the authorization Flint released instead. Absent until the payment is authorized, and on payments canceled before authorization.
 * @property-read 'requested_by_customer'|'duplicate'|'fraudulent'|'abandoned'|'invoice_payment_failed'|'invoice_voided'|'order_closed'|'payment_canceled'|'payment_returned'|string|null $cancellation_reason Flint-normalized reason the payment intent was canceled. Present only while status is canceled. A cancellation without a specific reason returns payment_canceled. Absent while last_payment_error.code is payment_blocked and Flint has not identified money to return. Unknown processor values are returned as payment_canceled.
 * @property-read \Flint\Model\Money|null $capturable_money The part of the authorization that can still be collected. Positive only while status is requires_capture, and zero after it is collected, released, or expires. Absent until the payment is authorized.
 * @property-read 'automatic'|'manual'|string|null $capture_method When money is collected. Defaults to automatic.
 * @property-read string|null $captured_at When money was captured. For automatic capture, this is when the payment succeeded. Absent until capture.
 * @property-read \Flint\Model\Money|null $captured_money The amount collected from the buyer. Zero while a hold is open, and positive whenever status is succeeded. Absent until the payment is authorized.
 * @property-read \Flint\Model\Money|null $captured_tip_money The part of captured_money that is a tip. Absent until the payment is collected.
 * @property-read string|null $checkout_session_id Flint checkout session ID associated with this payment, when present.
 * @property-read string|null $created_at RFC3339 timestamp.
 * @property-read string|null $customer_id Customer linked to this payment intent.
 * @property-read 'present'|'absent'|string $customer_presence Whether you took part in the latest charge. absent means the store charged your saved card while you weren't there, such as for a renewal or a fee. Each payment attempt sets it again.
 * @property-read list<\Flint\Model\PaymentDisputeOutcome> $dispute_outcomes Disputes and bank returns recorded for this payment, oldest first. Empty when there are none. Read each entry's reversed_money for the confirmed net amount the bank finally reversed. A missing amount means it is not yet known. Treat refunds separately. The outcomes show the latest recorded state when you read the payment. They can change independently of the payment intent's version and updated_at. Payment intent event payloads omit this field.
 * @property-read \Flint\Model\PaymentFulfillmentHold|null $fulfillment_hold Present when a payment provider asked Flint to pause fulfillment for this payment. While its status is active, open fulfillments are on hold.
 * @property-read string|null $invoice_id Bill this payment collects, when it pays a bill.
 * @property-read string|null $invoice_schedule_entry_id The bill installment this payment collects.
 * @property-read \Flint\Model\PaymentErrorSummary|null $last_payment_error Most recent payment error. Null when no payment error is recorded.
 * @property-read string|null $merchant_id Merchant that owns this payment intent.
 * @property-read string|null $order_edit_id The edit whose added balance this payment collects. Omitted when this payment doesn't collect an edit's balance.
 * @property-read string|null $order_id Order this payment belongs to.
 * @property-read 'flint'|'provider_dashboard'|'imported'|string $origin Always `flint`. Flint created this payment intent, even if the payment was later captured outside Flint.
 * @property-read 'checkout'|'payment_link'|'shop'|'invoice'|'subscription_initial'|'subscription_renewal'|'virtual_terminal'|'api'|string $payment_flow How the payment was started. Fixed when the payment is created.
 * @property-read string $payment_intent_id Flint payment intent ID.
 * @property-read list<'card'|'apple_pay'|'google_pay'|'affirm'|'ach_debit'|'card_present'|string> $payment_options Payment options the buyer can use for this payment.
 * @property-read \Flint\Model\PaymentSourceSummary|null $payment_source Summary of the card or bank account used for the payment. Absent until a payment source is attached.
 * @property-read string|null $receipt_email Email address for this payment's receipt. When it isn't set, Flint uses the buyer's email. `null` when no receipt email has been set on the payment.
 * @property-read 'none'|'partially_refunded'|'refunded'|string|null $refund_status How much of captured_money has been refunded to the original payment method, based on refunded_money.
 * @property-read \Flint\Model\Money|null $refunded_money Total refunded to the original payment method against captured_money, including processor refunds still pending. Failed and canceled refunds aren't counted. Zero when nothing has been refunded.
 * @property-read \Flint\Model\Money|null $released_money The part of the authorization returned to the buyer without being charged: the uncollected remainder after a partial capture, or the whole authorization after a cancellation or expiry. It was never collected, so it needs no refund. Absent until the payment is authorized.
 * @property-read string|null $return_id Flint return ID associated with this payment, when present.
 * @property-read string|null $return_resolution_id The return resolution whose balance this payment collects. Set for exchange balances and corrections.
 * @property-read 'card'|'apple_pay'|'google_pay'|'affirm'|'ach_debit'|'card_present'|string|null $selected_payment_option The payment option the most recent confirmation used. Absent until the payment intent is first confirmed.
 * @property-read string|null $statement_descriptor The text shown on the buyer's card or bank statement for this payment. `null` until the charge is created. `null` when the provider supplies no descriptor. Frozen when the charge is created.
 * @property-read 'requires_payment_method'|'requires_confirmation'|'requires_action'|'processing'|'requires_capture'|'canceled'|'succeeded'|'expired'|string $status Lifecycle status. requires_payment_method covers both a new payment and one whose last attempt failed, so read last_payment_error with it. succeeded, canceled, and expired are final. Refunds never change status.
 * @property-read string|null $subscription_id The subscription whose billing charged this payment: its first charge, a renewal, a retry or a setup fee. Not set for the checkout payment that created a subscription.
 * @property-read string $support_reference Opaque payment reference to share with merchant support. Do not parse its format.
 * @property-read \Flint\Model\Money|null $tip_money Portion of amount_money that is a tip. Uses amount_money's currency and is at most amount_money. `null` when no tip is set, and for a payment that is part of a purchase until its payment attempt has moved past requires_payment_method and requires_confirmation. A payment that is part of a purchase without a tip can return an amount of 0 instead.
 * @property-read 'goods'|'services'|'other'|string|null $transaction_purpose Why a bank debit is taken. Set only when payment_options includes ach_debit, and fixed once the payment intent exists.
 * @property-read string|null $updated_at RFC3339 timestamp.
 * @property-read int $version Persisted version of this resource's owned state. Expanded resources and external observations can change independently.
 */
class BuyerPaymentIntent extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'authorization_expires_at', 'authorized_at', 'authorized_money', 'cancellation_reason', 'capturable_money', 'capture_method', 'captured_at', 'captured_money', 'captured_tip_money', 'checkout_session_id', 'created_at', 'customer_id', 'customer_presence', 'dispute_outcomes', 'fulfillment_hold', 'invoice_id', 'invoice_schedule_entry_id', 'last_payment_error', 'merchant_id', 'order_edit_id', 'order_id', 'origin', 'payment_flow', 'payment_intent_id', 'payment_options', 'payment_source', 'receipt_email', 'refund_status', 'refunded_money', 'released_money', 'return_id', 'return_resolution_id', 'selected_payment_option', 'statement_descriptor', 'status', 'subscription_id', 'support_reference', 'tip_money', 'transaction_purpose', 'updated_at', 'version'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'authorized_money' => \Flint\Model\Money::class,
        'capturable_money' => \Flint\Model\Money::class,
        'captured_money' => \Flint\Model\Money::class,
        'captured_tip_money' => \Flint\Model\Money::class,
        'dispute_outcomes' => [\Flint\Model\PaymentDisputeOutcome::class],
        'fulfillment_hold' => \Flint\Model\PaymentFulfillmentHold::class,
        'last_payment_error' => \Flint\Model\PaymentErrorSummary::class,
        'payment_source' => \Flint\Model\PaymentSourceSummary::class,
        'refunded_money' => \Flint\Model\Money::class,
        'released_money' => \Flint\Model\Money::class,
        'tip_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

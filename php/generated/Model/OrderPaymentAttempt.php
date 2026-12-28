<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $completed_at RFC3339 timestamp.
 * @property-read \Flint\Model\Money $expected_outstanding_money The outstanding balance this attempt was started to collect, fixed when it started. For an order that gift cards partly cover, it includes the gift card part. Later changes to the order's balance don't change it, and a resume request that sends `expected_outstanding_money` is compared with this amount.
 * @property-read list<\Flint\Model\PaymentAttemptGiftCardRedemption> $gift_card_redemptions Gift cards this attempt holds or has redeemed, one entry per card. Each amount is reserved while the attempt is open and is taken from the card when the attempt succeeds. A failed or canceled attempt releases it. Empty when no gift card is used.
 * @property-read string|null $idempotency_key The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource. Buyer sessions on routes shared with merchants get `null`. `/v1/me` responses do not include this field.
 * @property-read bool $is_resumable Whether the attempt can continue through PayOrder with action: resume and this order_payment_attempt_id after any pending client action is complete. If false, check status before starting another payment; the attempt may still be in progress.
 * @property-read \Flint\Model\PaymentErrorSummary|null $last_payment_error The concluded failure of a payment leg that failed this attempt. Absent for non-payment failures.
 * @property-read 'payment'|'setup'|'settlement'|string $mode Whether the attempt collects the order's balance, saves a payment method without charging it, or settles the order without a processor payment.
 * @property-read string $order_id The order this payment attempt collects money for or saves a payment method for.
 * @property-read string $order_payment_attempt_id Unique identifier for this order payment attempt, prefixed `opat_`.
 * @property-read list<\Flint\Model\PaymentAttemptPaymentIntent> $payment_intents The payment intents this attempt collects through, each with its amount, status, tip, and latest error. Empty for an attempt that collects no processor payment, such as a setup, or an order that gift cards or return credit settle alone.
 * @property-read \Flint\Model\OrderPaymentAttemptPaymentMethodSave|null $payment_method_save Reports only a checkout buyer's skipped save when the pay request sent save_payment_method: true and the attempt paid without saving the payment method. A merchant save has no entry here; read payment_source.card.payment_method_id on the payment intent. A card typed into checkout and saved has no entry here; read payment_method_save on the checkout session for a card waiting for confirmation.
 * @property-read 'pending'|'refunded'|'authorization_released'|'needs_attention'|'not_charged'|string|null $payment_return_status Current return outcome from Get order payment attempt. Absent when no return is known.
 * @property-read list<\Flint\Model\PendingPaymentAction> $pending_actions Steps the buyer must finish in your client before the attempt can continue, such as authentication. Empty when none is pending. Complete them, then resume the attempt. A step that can't open as a URL isn't listed until you resume with `required_client_action_type`.
 * @property-read 'stripe'|string|null $required_client_action_type The `client_action_type` to resume this attempt with. Present while a pending step can't open as a Flint URL. Finish any steps in `pending_actions`, then resume with this type to receive the step. Omitted when no step needs a different type.
 * @property-read string|null $started_at RFC3339 timestamp.
 * @property-read 'processing'|'requires_action'|'requires_capture'|'partially_succeeded'|'succeeded'|'failed'|'expired'|'canceled'|string $status Where the attempt is in collecting payment or saving a payment method. `partially_succeeded`, `succeeded`, `failed`, `canceled`, and `expired` are final.
 * @property-read 'authorization_canceled'|'canceled_on_reader'|'reader_unavailable'|'coupon_reservation_failed'|'gift_card_hold_acquisition_failed'|'invalid_payment_source'|'inventory_unavailable'|'order_changed_before_payment'|'order_payment_customer_mismatch'|'other'|'payment_authorization_canceled'|'payment_authorization_expired'|'payment_confirmation_rejected'|'payment_link_capacity_claim_failed'|'payment_link_capacity_validation_failed'|'payment_method_activation_pending'|'payment_method_required'|'payment_option_not_allowed'|'payment_option_unavailable'|'payment_returned'|'payment_source_binding_failed'|'payment_source_conflict'|'payment_source_not_updatable'|'payment_source_ownership_mismatch'|'rate_limit_exceeded'|'resource_guarantee_failed'|'setup_action_unavailable'|'setup_hold_acquisition_failed'|'setup_result_incomplete'|'tip_allocation_sync_failed'|'zero_balance_hold_acquisition_failed'|string|null $status_reason Non-payment reason an attempt failed, was canceled, or expired. Failed attempts with an unmapped non-payment reason report other. Canceled and expired attempts include a reason only when it adds information beyond status. New values may be added.
 * @property-read list<'cancel'|string> $supported_actions Lifecycle actions accepted now. Cancel can be available during collection until a payment leg succeeds. A checkout credential sees only cancel when available. Attempts applying their outcome to the order and terminal attempts list no actions.
 */
class OrderPaymentAttempt extends \Flint\FlintObject
{
    protected const FIELDS = ['completed_at', 'expected_outstanding_money', 'gift_card_redemptions', 'idempotency_key', 'is_resumable', 'last_payment_error', 'mode', 'order_id', 'order_payment_attempt_id', 'payment_intents', 'payment_method_save', 'payment_return_status', 'pending_actions', 'required_client_action_type', 'started_at', 'status', 'status_reason', 'supported_actions'];
    protected const TYPES = [
        'expected_outstanding_money' => \Flint\Model\Money::class,
        'gift_card_redemptions' => [\Flint\Model\PaymentAttemptGiftCardRedemption::class],
        'last_payment_error' => \Flint\Model\PaymentErrorSummary::class,
        'payment_intents' => [\Flint\Model\PaymentAttemptPaymentIntent::class],
        'payment_method_save' => \Flint\Model\OrderPaymentAttemptPaymentMethodSave::class,
        'pending_actions' => [\Flint\Model\PendingPaymentAction::class],
    ] + parent::TYPES;
}

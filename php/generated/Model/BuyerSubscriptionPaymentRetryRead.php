<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $completed_at RFC3339 timestamp.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string|null $idempotency_key The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource.
 * @property-read \Flint\Model\PaymentErrorSummary|null $last_payment_error Why the retry failed. Present for a recorded payment failure or a temporary card protection refusal before an attempt.
 * @property-read string|null $order_id ID of the renewal order the retry collects. Omitted until Flint records it, which can be after processing starts.
 * @property-read string|null $payment_intent_id The payment intent this retry started. Omitted before charging begins or when no payment intent was created.
 * @property-read list<\Flint\Model\PendingPaymentAction>|null $pending_actions Bank verification for this retry's payment. Present while this buyer retry is processing, a bank step is available, and the credential can start a payment retry for the subscription.
 * @property-read string|null $started_at RFC3339 timestamp.
 * @property-read 'pending'|'processing'|'succeeded'|'failed'|string $status Where the retry is. Each value says what it means.
 * @property-read string $subscription_id ID of the past-due subscription whose payment this retry collects.
 * @property-read string $subscription_payment_retry_id The ID of this subscription payment retry.
 * @property-read string $updated_at RFC3339 timestamp.
 */
class BuyerSubscriptionPaymentRetryRead extends \Flint\FlintObject
{
    protected const FIELDS = ['completed_at', 'created_at', 'idempotency_key', 'last_payment_error', 'order_id', 'payment_intent_id', 'pending_actions', 'started_at', 'status', 'subscription_id', 'subscription_payment_retry_id', 'updated_at'];
    protected const TYPES = [
        'last_payment_error' => \Flint\Model\PaymentErrorSummary::class,
        'pending_actions' => [\Flint\Model\PendingPaymentAction::class],
    ] + parent::TYPES;
}

<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $active_subscription_payment_retry_id The retry that is pending or processing. Read it with GET /v1/me/subscriptions/{subscription_id}/payment-retries/{subscription_payment_retry_id} until its status is succeeded or failed.
 * @property-read int $max_retries The buyer limit per billing period. Currently 3.
 * @property-read int $remaining_retries Retries left this billing period, including retries the store started. A failed retry without a payment intent, payment attempt, or recorded payment error does not count. The quota resets when a later billing period becomes past due.
 */
class BuyerRetryPaymentActionOptions extends \Flint\FlintObject
{
    protected const FIELDS = ['active_subscription_payment_retry_id', 'max_retries', 'remaining_retries'];
}

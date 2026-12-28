<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $buyer_email Email used for risk evaluation at admission.
 * @property-read string|null $buyer_ip_address Canonical buyer IP stored at admission. API-key relays must supply a trusted buyer_ip_address.
 * @property-read \Flint\Model\PaymentSourceCardSummary|null $card The card recorded before authorization: brand, last four digits and issuing country, when available. funding is always null. Absent when nothing about the card was recorded.
 * @property-read string|null $card_fingerprint Merchant/environment-scoped fingerprint used by risk card-fingerprint lists. Never a raw provider fingerprint.
 * @property-read string $created_at UTC time the attempt was created.
 * @property-read 'card_declined'|'card_declined_do_not_retry'|'card_details_outdated'|'insufficient_funds'|'bank_account_closed'|'bank_account_not_found'|'bank_debit_not_authorized'|'bank_account_restricted'|'bank_debit_limit_exceeded'|'authentication_required'|'payment_blocked'|'expired_card'|'incorrect_cvc'|'lost_card'|'stolen_card'|'do_not_honor'|'fraudulent'|'processing_error'|'payment_method_unavailable'|'payment_method_declined'|'payment_not_completed'|'payment_action_expired'|'payment_method_temporarily_unavailable'|'incorrect_pin'|'pin_try_exceeded'|'pin_required'|'confirmation_token_account_mismatch'|'confirmation_token_options_mismatch'|'merchant_not_accepting_payments'|'payment_failed'|string $failure_code Why this attempt failed, from the same vocabulary as last_payment_error.code. Unrecognized provider reasons are payment_failed. merchant_not_accepting_payments means Flint returned the payment because your account couldn't accept payments when it completed; the buyer's payment method was fine, so it is no reason to block the buyer.
 * @property-read string $payment_attempt_id Identity of the failed attempt.
 */
class FailedPaymentAttempt extends \Flint\FlintObject
{
    protected const FIELDS = ['buyer_email', 'buyer_ip_address', 'card', 'card_fingerprint', 'created_at', 'failure_code', 'payment_attempt_id'];
    protected const TYPES = [
        'card' => \Flint\Model\PaymentSourceCardSummary::class,
    ] + parent::TYPES;
}

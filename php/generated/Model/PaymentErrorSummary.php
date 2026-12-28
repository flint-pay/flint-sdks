<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'card_declined'|'card_declined_do_not_retry'|'card_details_outdated'|'insufficient_funds'|'bank_account_closed'|'bank_account_not_found'|'bank_debit_not_authorized'|'bank_account_restricted'|'bank_debit_limit_exceeded'|'authentication_required'|'payment_blocked'|'expired_card'|'incorrect_cvc'|'lost_card'|'stolen_card'|'do_not_honor'|'fraudulent'|'processing_error'|'payment_method_unavailable'|'payment_method_declined'|'payment_not_completed'|'payment_action_expired'|'payment_method_temporarily_unavailable'|'incorrect_pin'|'pin_try_exceeded'|'pin_required'|'confirmation_token_account_mismatch'|'confirmation_token_options_mismatch'|'merchant_not_accepting_payments'|'payment_failed'|string $code Flint-normalized payment failure code. Unknown provider values are returned as payment_failed.
 * @property-read string $failed_at Time the payment attempt concluded in failure.
 * @property-read string $message Flint-authored merchant-facing payment failure message. This is stable explanatory text, not raw provider copy.
 * @property-read \Flint\Model\ErrorRemediation $remediation Guidance for resolving the payment failure before trying to collect again.
 */
class PaymentErrorSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['code', 'failed_at', 'message', 'remediation'];
    protected const TYPES = [
        'remediation' => \Flint\Model\ErrorRemediation::class,
    ] + parent::TYPES;
}

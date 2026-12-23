<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?string $buyer_email
 * @property-read ?string $buyer_ip_address
 * @property-read ?PaymentSourceCardSummary $card
 * @property-read ?string $card_fingerprint
 * @property-read string $created_at
 * @property-read string $failure_code
 * @property-read string $payment_attempt_id
 * Presence-aware response; omitted optional fields return null. */
final class FailedPaymentAttempt extends Model {
    /** @param array{'buyer_email'?: string, 'buyer_ip_address'?: string, 'card'?: mixed, 'card_fingerprint'?: string, 'created_at': string, 'failure_code': string, 'payment_attempt_id': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('FailedPaymentAttempt')); }
    /** Email used for risk evaluation at admission.
     * @return ?string
     */
    public function getBuyerEmail(): ?string { return $this->get('buyer_email'); }
    public function hasBuyerEmail(): bool { return $this->has('buyer_email'); }
    /** Canonical buyer IP stored at admission. API-key relays must supply a trusted buyer_ip_address.
     * @return ?string
     */
    public function getBuyerIpAddress(): ?string { return $this->get('buyer_ip_address'); }
    public function hasBuyerIpAddress(): bool { return $this->has('buyer_ip_address'); }
    /** The card recorded before authorization: brand, last four digits and issuing country, when available. funding is always null. Absent when nothing about the card was recorded. Display details for a card payment source: brand, last four digits, issuing country, funding type, and payment method ID.
     * @return ?PaymentSourceCardSummary
     */
    public function getCard(): ?PaymentSourceCardSummary { return $this->get('card'); }
    public function hasCard(): bool { return $this->has('card'); }
    /** Merchant/environment-scoped fingerprint used by risk card-fingerprint lists. Never a raw provider fingerprint.
     * @return ?string
     */
    public function getCardFingerprint(): ?string { return $this->get('card_fingerprint'); }
    public function hasCardFingerprint(): bool { return $this->has('card_fingerprint'); }
    /** UTC time the attempt was created. Format: date-time.
     * @return string
     */
    public function getCreatedAt(): string { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** Why this attempt failed, from the same vocabulary as last_payment_error.code. Unrecognized provider reasons are payment_failed. merchant_not_accepting_payments means Flint returned the payment because your account couldn't accept payments when it completed; the buyer's payment method was fine, so it is no reason to block the buyer. Value enum: "card_declined", "card_declined_do_not_retry", "card_details_outdated", "insufficient_funds", "bank_account_closed", "bank_account_not_found", "bank_debit_not_authorized", "bank_account_restricted", "bank_debit_limit_exceeded", "authentication_required", "payment_blocked", "expired_card", "incorrect_cvc", "lost_card", "stolen_card", "do_not_honor", "fraudulent", "processing_error", "payment_method_unavailable", "payment_method_declined", "payment_not_completed", "payment_action_expired", "payment_method_temporarily_unavailable", "incorrect_pin", "pin_try_exceeded", "pin_required", "confirmation_token_account_mismatch", "confirmation_token_options_mismatch", "merchant_not_accepting_payments", "payment_failed".
     * @return string
     */
    public function getFailureCode(): string { return $this->get('failure_code'); }
    public function hasFailureCode(): bool { return $this->has('failure_code'); }
    /** Identity of the failed attempt.
     * @return string
     */
    public function getPaymentAttemptId(): string { return $this->get('payment_attempt_id'); }
    public function hasPaymentAttemptId(): bool { return $this->has('payment_attempt_id'); }
}

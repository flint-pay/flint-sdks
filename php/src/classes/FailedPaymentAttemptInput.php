<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $buyer_email
 * @property-read string $buyer_ip_address
 * @property-read PaymentSourceCardSummaryInput|array<array-key, mixed>|\stdClass $card
 * @property-read string $card_fingerprint
 * @property-read string|\DateTimeInterface $created_at
 * @property-read string $failure_code
 * @property-read string $payment_attempt_id
 * Presence-aware input; omitted fields throw when accessed. */
final class FailedPaymentAttemptInput extends Model {
    /** @param array{'buyer_email'?: string, 'buyer_ip_address'?: string, 'card'?: PaymentSourceCardSummaryInput|array<array-key, mixed>|\stdClass, 'card_fingerprint'?: string, 'created_at': string|\DateTimeInterface, 'failure_code': string, 'payment_attempt_id': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('FailedPaymentAttemptInput')); }
    /** Email used for risk evaluation at admission.
     * @return string
     * @throws SdkError When buyer_email is omitted; use hasBuyerEmail() or valueOrDefault().
     */
    public function getBuyerEmail(): string { return $this->get('buyer_email'); }
    public function hasBuyerEmail(): bool { return $this->has('buyer_email'); }
    /** Canonical buyer IP stored at admission. API-key relays must supply a trusted buyer_ip_address.
     * @return string
     * @throws SdkError When buyer_ip_address is omitted; use hasBuyerIpAddress() or valueOrDefault().
     */
    public function getBuyerIpAddress(): string { return $this->get('buyer_ip_address'); }
    public function hasBuyerIpAddress(): bool { return $this->has('buyer_ip_address'); }
    /** The card recorded before authorization: brand, last four digits and issuing country, when available. funding is always null. Absent when nothing about the card was recorded. Display details for a card payment source: brand, last four digits, issuing country, funding type, and payment method ID.
     * @return PaymentSourceCardSummaryInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When card is omitted; use hasCard() or valueOrDefault().
     */
    public function getCard(): mixed { return $this->get('card'); }
    public function hasCard(): bool { return $this->has('card'); }
    /** Merchant/environment-scoped fingerprint used by risk card-fingerprint lists. Never a raw provider fingerprint.
     * @return string
     * @throws SdkError When card_fingerprint is omitted; use hasCardFingerprint() or valueOrDefault().
     */
    public function getCardFingerprint(): string { return $this->get('card_fingerprint'); }
    public function hasCardFingerprint(): bool { return $this->has('card_fingerprint'); }
    /** UTC time the attempt was created. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When created_at is omitted; use hasCreatedAt() or valueOrDefault().
     */
    public function getCreatedAt(): string|\DateTimeInterface { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** Why this attempt failed, from the same vocabulary as last_payment_error.code. Unrecognized provider reasons are payment_failed. merchant_not_accepting_payments means Flint returned the payment because your account couldn't accept payments when it completed; the buyer's payment method was fine, so it is no reason to block the buyer. Value enum: "card_declined", "card_declined_do_not_retry", "card_details_outdated", "insufficient_funds", "bank_account_closed", "bank_account_not_found", "bank_debit_not_authorized", "bank_account_restricted", "bank_debit_limit_exceeded", "authentication_required", "payment_blocked", "expired_card", "incorrect_cvc", "lost_card", "stolen_card", "do_not_honor", "fraudulent", "processing_error", "payment_method_unavailable", "payment_method_declined", "payment_not_completed", "payment_action_expired", "payment_method_temporarily_unavailable", "incorrect_pin", "pin_try_exceeded", "pin_required", "confirmation_token_account_mismatch", "confirmation_token_options_mismatch", "merchant_not_accepting_payments", "payment_failed".
     * @return string
     * @throws SdkError When failure_code is omitted; use hasFailureCode() or valueOrDefault().
     */
    public function getFailureCode(): string { return $this->get('failure_code'); }
    public function hasFailureCode(): bool { return $this->has('failure_code'); }
    /** Identity of the failed attempt. Example: "pia_01KEZF7C00CGGHWWR7KPCGNJRM".
     * @return string
     * @throws SdkError When payment_attempt_id is omitted; use hasPaymentAttemptId() or valueOrDefault().
     */
    public function getPaymentAttemptId(): string { return $this->get('payment_attempt_id'); }
    public function hasPaymentAttemptId(): bool { return $this->has('payment_attempt_id'); }
}

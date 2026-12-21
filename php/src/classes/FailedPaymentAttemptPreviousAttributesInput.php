<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $buyer_email
 * @property-read string|null $buyer_ip_address
 * @property-read PaymentSourceCardSummaryPreviousAttributesInput|array<array-key, mixed>|\stdClass|null $card
 * @property-read string|null $card_brand
 * @property-read string|null $card_country
 * @property-read string|null $card_fingerprint
 * @property-read string|null $card_last4
 * @property-read string|\DateTimeInterface|null $created_at
 * @property-read string|null $decline_code
 * @property-read string|null $failure_code
 * @property-read string|null $payment_attempt_id
 * @property-read string|null $shop_id
 * Presence-aware input; omitted fields throw when accessed. */
final class FailedPaymentAttemptPreviousAttributesInput extends Model {
    /** @param array{'buyer_email'?: string|null, 'buyer_ip_address'?: string|null, 'card'?: PaymentSourceCardSummaryPreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'card_brand'?: string|null, 'card_country'?: string|null, 'card_fingerprint'?: string|null, 'card_last4'?: string|null, 'created_at'?: string|\DateTimeInterface|null, 'decline_code'?: string|null, 'failure_code'?: string|null, 'payment_attempt_id'?: string|null, 'shop_id'?: string|null, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('FailedPaymentAttemptPreviousAttributesInput')); }
    /** Email used for risk evaluation at admission. anyOf[1] (Value): string. Email used for risk evaluation at admission. anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When buyer_email is omitted; use hasBuyerEmail() or valueOrDefault().
     */
    public function getBuyerEmail(): mixed { return $this->get('buyer_email'); }
    public function hasBuyerEmail(): bool { return $this->has('buyer_email'); }
    /** Canonical buyer IP stored at admission. API-key relays must supply a trusted buyer_ip_address. anyOf[1] (Value): string. Canonical buyer IP stored at admission. API-key relays must supply a trusted buyer_ip_address. anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When buyer_ip_address is omitted; use hasBuyerIpAddress() or valueOrDefault().
     */
    public function getBuyerIpAddress(): mixed { return $this->get('buyer_ip_address'); }
    public function hasBuyerIpAddress(): bool { return $this->has('buyer_ip_address'); }
    /** Display details for a card payment source: brand, last four digits, issuing country, funding type, and payment method ID. anyOf[1] (Value): {@see PaymentSourceCardSummaryPreviousAttributesInput}. anyOf[2] (Value): null.
     * @return PaymentSourceCardSummaryPreviousAttributesInput|array<array-key, mixed>|\stdClass|null
     * @throws SdkError When card is omitted; use hasCard() or valueOrDefault().
     */
    public function getCard(): mixed { return $this->get('card'); }
    public function hasCard(): bool { return $this->has('card'); }
    /** Card brand recorded before authorization, when available. anyOf[1] (Value): string. Card brand recorded before authorization, when available. anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When card_brand is omitted; use hasCardBrand() or valueOrDefault().
     */
    public function getCardBrand(): mixed { return $this->get('card_brand'); }
    public function hasCardBrand(): bool { return $this->has('card_brand'); }
    /** Card issuing country, when provided by the processor. Not the buyer IP's country. anyOf[1] (Value): string. Card issuing country, when provided by the processor. Not the buyer IP's country. anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When card_country is omitted; use hasCardCountry() or valueOrDefault().
     */
    public function getCardCountry(): mixed { return $this->get('card_country'); }
    public function hasCardCountry(): bool { return $this->has('card_country'); }
    /** Merchant/environment-scoped fingerprint used by risk card-fingerprint lists. Never a raw provider fingerprint. anyOf[1] (Value): string. Merchant/environment-scoped fingerprint used by risk card-fingerprint lists. Never a raw provider fingerprint. anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When card_fingerprint is omitted; use hasCardFingerprint() or valueOrDefault().
     */
    public function getCardFingerprint(): mixed { return $this->get('card_fingerprint'); }
    public function hasCardFingerprint(): bool { return $this->has('card_fingerprint'); }
    /** Last four card digits recorded before authorization. Not a unique card identity. anyOf[1] (Value): string. Last four card digits recorded before authorization. Not a unique card identity. anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When card_last4 is omitted; use hasCardLast4() or valueOrDefault().
     */
    public function getCardLast4(): mixed { return $this->get('card_last4'); }
    public function hasCardLast4(): bool { return $this->has('card_last4'); }
    /** UTC time the attempt was created. anyOf[1] (Value): string. UTC time the attempt was created. Format: date-time. Example: "2026-08-02T16:00:00Z". anyOf[2] (Value): null.
     * @return string|\DateTimeInterface|null
     * @throws SdkError When created_at is omitted; use hasCreatedAt() or valueOrDefault().
     */
    public function getCreatedAt(): mixed { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** Stable decline code recorded for this attempt, from the same vocabulary as last_payment_error.code. merchant_not_accepting_payments means Flint returned the payment because your account couldn't accept payments when it completed; the buyer's payment method was fine, so it is no reason to block the buyer. anyOf[1] (Value): string. Stable decline code recorded for this attempt, from the same vocabulary as last_payment_error.code. merchant_not_accepting_payments means Flint returned the payment because your account couldn't accept payments when it completed; the buyer's payment method was fine, so it is no reason to block the buyer. anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When decline_code is omitted; use hasDeclineCode() or valueOrDefault().
     */
    public function getDeclineCode(): mixed { return $this->get('decline_code'); }
    public function hasDeclineCode(): bool { return $this->has('decline_code'); }
    /** Decline reason for a failed payment, from the same vocabulary as the payment's last_payment_error.code. Unrecognized provider reasons are payment_failed. Value enum: "card_declined", "card_declined_do_not_retry", "card_details_outdated", "insufficient_funds", "bank_account_closed", "bank_account_not_found", "bank_debit_not_authorized", "bank_account_restricted", "bank_debit_limit_exceeded", "authentication_required", "payment_blocked", "expired_card", "incorrect_cvc", "lost_card", "stolen_card", "do_not_honor", "fraudulent", "processing_error", "payment_method_unavailable", "payment_method_declined", "payment_not_completed", "payment_action_expired", "payment_method_temporarily_unavailable", "incorrect_pin", "pin_try_exceeded", "pin_required", "confirmation_token_account_mismatch", "confirmation_token_options_mismatch", "merchant_not_accepting_payments", "payment_failed". anyOf[1] (Value): string. Decline reason for a failed payment, from the same vocabulary as the payment's last_payment_error.code. Unrecognized provider reasons are payment_failed. Value enum: "card_declined", "card_declined_do_not_retry", "card_details_outdated", "insufficient_funds", "bank_account_closed", "bank_account_not_found", "bank_debit_not_authorized", "bank_account_restricted", "bank_debit_limit_exceeded", "authentication_required", "payment_blocked", "expired_card", "incorrect_cvc", "lost_card", "stolen_card", "do_not_honor", "fraudulent", "processing_error", "payment_method_unavailable", "payment_method_declined", "payment_not_completed", "payment_action_expired", "payment_method_temporarily_unavailable", "incorrect_pin", "pin_try_exceeded", "pin_required", "confirmation_token_account_mismatch", "confirmation_token_options_mismatch", "merchant_not_accepting_payments", "payment_failed". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When failure_code is omitted; use hasFailureCode() or valueOrDefault().
     */
    public function getFailureCode(): mixed { return $this->get('failure_code'); }
    public function hasFailureCode(): bool { return $this->has('failure_code'); }
    /** Identity of the failed attempt. anyOf[1] (Value): string. Identity of the failed attempt. Example: "pia_01KEZF7C00CGGHWWR7KPCGNJRM". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When payment_attempt_id is omitted; use hasPaymentAttemptId() or valueOrDefault().
     */
    public function getPaymentAttemptId(): mixed { return $this->get('payment_attempt_id'); }
    public function hasPaymentAttemptId(): bool { return $this->has('payment_attempt_id'); }
    /** Shop that created the order, when present. anyOf[1] (Value): string. Shop that created the order, when present. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When shop_id is omitted; use hasShopId() or valueOrDefault().
     */
    public function getShopId(): mixed { return $this->get('shop_id'); }
    public function hasShopId(): bool { return $this->has('shop_id'); }
}

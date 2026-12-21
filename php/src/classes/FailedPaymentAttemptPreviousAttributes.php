<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $buyer_email
 * @property-read string|null $buyer_ip_address
 * @property-read PaymentSourceCardSummaryPreviousAttributes|null $card
 * @property-read string|null $card_brand
 * @property-read string|null $card_country
 * @property-read string|null $card_fingerprint
 * @property-read string|null $card_last4
 * @property-read string|null $created_at
 * @property-read string|null $decline_code
 * @property-read string|null $failure_code
 * @property-read string|null $payment_attempt_id
 * @property-read string|null $shop_id
 * Presence-aware response; omitted optional fields return null. */
final class FailedPaymentAttemptPreviousAttributes extends Model {
    /** @param array{'buyer_email'?: mixed, 'buyer_ip_address'?: mixed, 'card'?: mixed, 'card_brand'?: mixed, 'card_country'?: mixed, 'card_fingerprint'?: mixed, 'card_last4'?: mixed, 'created_at'?: mixed, 'decline_code'?: mixed, 'failure_code'?: mixed, 'payment_attempt_id'?: mixed, 'shop_id'?: mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('FailedPaymentAttemptPreviousAttributes')); }
    /** Email used for risk evaluation at admission. anyOf[1] (Value): string. Email used for risk evaluation at admission. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getBuyerEmail(): string|null { return $this->get('buyer_email'); }
    public function hasBuyerEmail(): bool { return $this->has('buyer_email'); }
    /** Canonical buyer IP stored at admission. API-key relays must supply a trusted buyer_ip_address. anyOf[1] (Value): string. Canonical buyer IP stored at admission. API-key relays must supply a trusted buyer_ip_address. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getBuyerIpAddress(): string|null { return $this->get('buyer_ip_address'); }
    public function hasBuyerIpAddress(): bool { return $this->has('buyer_ip_address'); }
    /** Display details for a card payment source: brand, last four digits, issuing country, funding type, and payment method ID. anyOf[1] (Value): {@see PaymentSourceCardSummaryPreviousAttributes}. anyOf[2] (Value): null.
     * @return PaymentSourceCardSummaryPreviousAttributes|null
     */
    public function getCard(): PaymentSourceCardSummaryPreviousAttributes|null { return $this->get('card'); }
    public function hasCard(): bool { return $this->has('card'); }
    /** Card brand recorded before authorization, when available. anyOf[1] (Value): string. Card brand recorded before authorization, when available. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getCardBrand(): string|null { return $this->get('card_brand'); }
    public function hasCardBrand(): bool { return $this->has('card_brand'); }
    /** Card issuing country, when provided by the processor. Not the buyer IP's country. anyOf[1] (Value): string. Card issuing country, when provided by the processor. Not the buyer IP's country. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getCardCountry(): string|null { return $this->get('card_country'); }
    public function hasCardCountry(): bool { return $this->has('card_country'); }
    /** Merchant/environment-scoped fingerprint used by risk card-fingerprint lists. Never a raw provider fingerprint. anyOf[1] (Value): string. Merchant/environment-scoped fingerprint used by risk card-fingerprint lists. Never a raw provider fingerprint. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getCardFingerprint(): string|null { return $this->get('card_fingerprint'); }
    public function hasCardFingerprint(): bool { return $this->has('card_fingerprint'); }
    /** Last four card digits recorded before authorization. Not a unique card identity. anyOf[1] (Value): string. Last four card digits recorded before authorization. Not a unique card identity. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getCardLast4(): string|null { return $this->get('card_last4'); }
    public function hasCardLast4(): bool { return $this->has('card_last4'); }
    /** UTC time the attempt was created. anyOf[1] (Value): string. UTC time the attempt was created. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getCreatedAt(): string|null { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** Stable decline code recorded for this attempt, from the same vocabulary as last_payment_error.code. merchant_not_accepting_payments means Flint returned the payment because your account couldn't accept payments when it completed; the buyer's payment method was fine, so it is no reason to block the buyer. anyOf[1] (Value): string. Stable decline code recorded for this attempt, from the same vocabulary as last_payment_error.code. merchant_not_accepting_payments means Flint returned the payment because your account couldn't accept payments when it completed; the buyer's payment method was fine, so it is no reason to block the buyer. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getDeclineCode(): string|null { return $this->get('decline_code'); }
    public function hasDeclineCode(): bool { return $this->has('decline_code'); }
    /** Decline reason for a failed payment, from the same vocabulary as the payment's last_payment_error.code. Unrecognized provider reasons are payment_failed. Value enum: "card_declined", "card_declined_do_not_retry", "card_details_outdated", "insufficient_funds", "bank_account_closed", "bank_account_not_found", "bank_debit_not_authorized", "bank_account_restricted", "bank_debit_limit_exceeded", "authentication_required", "payment_blocked", "expired_card", "incorrect_cvc", "lost_card", "stolen_card", "do_not_honor", "fraudulent", "processing_error", "payment_method_unavailable", "payment_method_declined", "payment_not_completed", "payment_action_expired", "payment_method_temporarily_unavailable", "incorrect_pin", "pin_try_exceeded", "pin_required", "confirmation_token_account_mismatch", "confirmation_token_options_mismatch", "merchant_not_accepting_payments", "payment_failed". anyOf[1] (Value): string. Decline reason for a failed payment, from the same vocabulary as the payment's last_payment_error.code. Unrecognized provider reasons are payment_failed. Value enum: "card_declined", "card_declined_do_not_retry", "card_details_outdated", "insufficient_funds", "bank_account_closed", "bank_account_not_found", "bank_debit_not_authorized", "bank_account_restricted", "bank_debit_limit_exceeded", "authentication_required", "payment_blocked", "expired_card", "incorrect_cvc", "lost_card", "stolen_card", "do_not_honor", "fraudulent", "processing_error", "payment_method_unavailable", "payment_method_declined", "payment_not_completed", "payment_action_expired", "payment_method_temporarily_unavailable", "incorrect_pin", "pin_try_exceeded", "pin_required", "confirmation_token_account_mismatch", "confirmation_token_options_mismatch", "merchant_not_accepting_payments", "payment_failed". anyOf[2] (Value): null.
     * @return string|null
     */
    public function getFailureCode(): string|null { return $this->get('failure_code'); }
    public function hasFailureCode(): bool { return $this->has('failure_code'); }
    /** Identity of the failed attempt. anyOf[1] (Value): string. Identity of the failed attempt. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getPaymentAttemptId(): string|null { return $this->get('payment_attempt_id'); }
    public function hasPaymentAttemptId(): bool { return $this->has('payment_attempt_id'); }
    /** Shop that created the order, when present. anyOf[1] (Value): string. Shop that created the order, when present. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getShopId(): string|null { return $this->get('shop_id'); }
    public function hasShopId(): bool { return $this->has('shop_id'); }
}

<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read CardDetailsPreviousAttributes|null $card
 * @property-read PaymentMethodConsentPreviousAttributes|null $consent
 * @property-read string|null $created_at
 * @property-read ExpandedCustomerSummaryPreviousAttributes|null $customer
 * @property-read string|null $customer_id
 * @property-read string|null $fingerprint
 * @property-read bool|null $is_default
 * @property-read bool|null $is_removing
 * @property-read PaymentErrorSummaryPreviousAttributes|null $last_payment_error
 * @property-read string|null $merchant_id
 * @property-read string|null $origin
 * @property-read string|null $payment_method_id
 * @property-read string|null $saved_with
 * @property-read string|null $status
 * @property-read string|null $type
 * @property-read string|null $updated_at
 * @property-read string|null $usage
 * Presence-aware response; omitted optional fields return null. */
final class PaymentMethodActivatedInstalledMerchantsEventDataPreviousAttributes extends Model {
    /** @param array{'card'?: mixed, 'consent'?: mixed, 'created_at'?: mixed, 'customer'?: mixed, 'customer_id'?: mixed, 'fingerprint'?: mixed, 'is_default'?: mixed, 'is_removing'?: mixed, 'last_payment_error'?: mixed, 'merchant_id'?: mixed, 'origin'?: mixed, 'payment_method_id'?: mixed, 'saved_with'?: mixed, 'status'?: mixed, 'type'?: mixed, 'updated_at'?: mixed, 'usage'?: mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PaymentMethodActivatedInstalledMerchantsEventDataPreviousAttributes')); }
    /** Brand, expiry and last four digits. Present when `type` is `card`. anyOf[1] (Value): {@see CardDetailsPreviousAttributes}. anyOf[2] (Value): null.
     * @return CardDetailsPreviousAttributes|null
     */
    public function getCard(): CardDetailsPreviousAttributes|null { return $this->get('card'); }
    public function hasCard(): bool { return $this->has('card'); }
    /** Recorded consent for the card save. Null when Flint has no recorded wording for this card. anyOf[1] (Value): {@see PaymentMethodConsentPreviousAttributes}. anyOf[2] (Value): null.
     * @return PaymentMethodConsentPreviousAttributes|null
     */
    public function getConsent(): PaymentMethodConsentPreviousAttributes|null { return $this->get('consent'); }
    public function hasConsent(): bool { return $this->has('consent'); }
    /** RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getCreatedAt(): string|null { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** Present only when `expand` includes `customer`; `null` when expanded and there is no related customer. anyOf[1] (Value): {@see ExpandedCustomerSummaryPreviousAttributes}. anyOf[2] (Value): null.
     * @return ExpandedCustomerSummaryPreviousAttributes|null
     */
    public function getCustomer(): ExpandedCustomerSummaryPreviousAttributes|null { return $this->get('customer'); }
    public function hasCustomer(): bool { return $this->has('customer'); }
    /** Customer this payment method belongs to. anyOf[1] (Value): string. Customer this payment method belongs to. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getCustomerId(): string|null { return $this->get('customer_id'); }
    public function hasCustomerId(): bool { return $this->has('customer_id'); }
    /** A value that is the same for every saved copy of one card number at this merchant and environment, so you can spot duplicates. It doesn't identify the card anywhere else. A card added through Apple Pay or Google Pay can have a different fingerprint from the same card typed in. anyOf[1] (Value): string. A value that is the same for every saved copy of one card number at this merchant and environment, so you can spot duplicates. It doesn't identify the card anywhere else. A card added through Apple Pay or Google Pay can have a different fingerprint from the same card typed in. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getFingerprint(): string|null { return $this->get('fingerprint'); }
    public function hasFingerprint(): bool { return $this->has('fingerprint'); }
    /** Whether this is the customer's default payment method, the one Customer.default_payment_method_id names. Change the default with PATCH /v1/customers/{customer_id}; that sends customer.updated, not a payment method event. Existing subscriptions keep their payment_method_id. anyOf[1] (Value): boolean. Whether this is the customer's default payment method, the one Customer.default_payment_method_id names. Change the default with PATCH /v1/customers/{customer_id}; that sends customer.updated, not a payment method event. Existing subscriptions keep their payment_method_id. anyOf[2] (Value): null.
     * @return bool|null
     */
    public function getIsDefault(): bool|null { return $this->get('is_default'); }
    public function hasIsDefault(): bool { return $this->has('is_default'); }
    /** Removal is in progress. Show this card as Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new payment, subscription, or default. Flint retries abandoned removals automatically. anyOf[1] (Value): boolean. Removal is in progress. Show this card as Removing and offer retry with DELETE /v1/payment-methods/{payment_method_id}, or DELETE /v1/me/payment-methods/{payment_method_id} for buyers. Do not offer it for a new payment, subscription, or default. Flint retries abandoned removals automatically. anyOf[2] (Value): null.
     * @return bool|null
     */
    public function getIsRemoving(): bool|null { return $this->get('is_removing'); }
    public function hasIsRemoving(): bool { return $this->has('is_removing'); }
    /** The reason a card setup failed, when Flint has recorded it. anyOf[1] (Value): {@see PaymentErrorSummaryPreviousAttributes}. anyOf[2] (Value): null.
     * @return PaymentErrorSummaryPreviousAttributes|null
     */
    public function getLastPaymentError(): PaymentErrorSummaryPreviousAttributes|null { return $this->get('last_payment_error'); }
    public function hasLastPaymentError(): bool { return $this->has('last_payment_error'); }
    /** ID of the merchant this resource belongs to. anyOf[1] (Value): string. ID of the merchant this resource belongs to. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getMerchantId(): string|null { return $this->get('merchant_id'); }
    public function hasMerchantId(): bool { return $this->has('merchant_id'); }
    /** `imported` for a saved card migrated from another processor account or imported from your own payment provider account. Omitted for other cards. Value enum: "imported". anyOf[1] (Value): string. `imported` for a saved card migrated from another processor account or imported from your own payment provider account. Omitted for other cards. Value enum: "imported". anyOf[2] (Value): null.
     * @return string|null
     */
    public function getOrigin(): string|null { return $this->get('origin'); }
    public function hasOrigin(): bool { return $this->has('origin'); }
    /** Unique identifier for this payment method, prefixed `pm_`. anyOf[1] (Value): string. Unique identifier for this payment method, prefixed `pm_`. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getPaymentMethodId(): string|null { return $this->get('payment_method_id'); }
    public function hasPaymentMethodId(): bool { return $this->has('payment_method_id'); }
    /** Where the buyer saved this payment method. Returned on /v1/me/payment-methods responses when Flint wallet support is enabled. Accept future values. Value enum: "flint", "store". anyOf[1] (Value): string. Where the buyer saved this payment method. Returned on /v1/me/payment-methods responses when Flint wallet support is enabled. Accept future values. Value enum: "flint", "store". anyOf[2] (Value): null.
     * @return string|null
     */
    public function getSavedWith(): string|null { return $this->get('saved_with'); }
    public function hasSavedWith(): bool { return $this->has('saved_with'); }
    /** The saved card lifecycle. Offer the card for a new payment only when status is active and is_removing is false. Treat any other status as not chargeable, including values added later. Value enum: "pending", "active", "expired", "archived", "failed", "locked". anyOf[1] (Value): string. The saved card lifecycle. Offer the card for a new payment only when status is active and is_removing is false. Treat any other status as not chargeable, including values added later. Value enum: "pending", "active", "expired", "archived", "failed", "locked". anyOf[2] (Value): null.
     * @return string|null
     */
    public function getStatus(): string|null { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** Kind of payment method. Value enum: "card". anyOf[1] (Value): string. Kind of payment method. Value enum: "card". anyOf[2] (Value): null.
     * @return string|null
     */
    public function getType(): string|null { return $this->get('type'); }
    public function hasType(): bool { return $this->has('type'); }
    /** RFC3339 timestamp. anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getUpdatedAt(): string|null { return $this->get('updated_at'); }
    public function hasUpdatedAt(): bool { return $this->has('updated_at'); }
    /** When Flint may charge the payment method. off_session payment methods can pay subscriptions, automatic invoices, and other charges without the buyer, and can be a customer's default. on_session payment methods were saved by the buyer in checkout for faster checkout at this merchant; Flint charges them only in checkouts the buyer completes and refuses them for any charge without the buyer and as a default. Payment methods saved before usage existed are off_session. Value enum: "on_session", "off_session". anyOf[1] (Value): string. When Flint may charge the payment method. off_session payment methods can pay subscriptions, automatic invoices, and other charges without the buyer, and can be a customer's default. on_session payment methods were saved by the buyer in checkout for faster checkout at this merchant; Flint charges them only in checkouts the buyer completes and refuses them for any charge without the buyer and as a default. Payment methods saved before usage existed are off_session. Value enum: "on_session", "off_session". anyOf[2] (Value): null.
     * @return string|null
     */
    public function getUsage(): string|null { return $this->get('usage'); }
    public function hasUsage(): bool { return $this->has('usage'); }
}

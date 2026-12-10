<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read Address|null $billing_address
 * @property-read string $created_at
 * @property-read string $customer_id
 * @property-read string|null $customer_since_at
 * @property-read ?string $default_invoice_payment_term_id
 * @property-read ExpandedPaymentMethodSummary|null $default_payment_method
 * @property-read string|null $default_payment_method_id
 * @property-read string|null $email
 * @property-read string|null $external_reference_id
 * @property-read string|null $internal_note
 * @property-read ?bool $is_merchant_verified
 * @property-read ?MarketingConsent $marketing_consent
 * @property-read string $merchant_id
 * @property-read ?array<array-key, string> $metadata
 * @property-read string|null $name
 * @property-read ?CustomerOnAccount $on_account
 * @property-read ?string $origin
 * @property-read string|null $phone
 * @property-read string|null $price_list_id
 * @property-read ?CustomerPurchases $purchases
 * @property-read ?CustomerReceivables $receivables
 * @property-read string|null $segment
 * @property-read Address|null $shipping_address
 * @property-read string $status
 * @property-read ?bool $tax_exempt
 * @property-read TaxIdentity|null $tax_identity
 * @property-read ?string $test_clock_id
 * @property-read string $updated_at
 * @property-read int $version
 * Presence-aware response; omitted optional fields return null. */
final class CustomerCreatedInstalledMerchantsEventDataObject extends Model {
    /** @param array{'billing_address': mixed, 'created_at': string, 'customer_id': string, 'customer_since_at'?: string|null, 'default_invoice_payment_term_id'?: string, 'default_payment_method'?: mixed, 'default_payment_method_id': string|null, 'email': string|null, 'external_reference_id': string|null, 'internal_note': string|null, 'is_merchant_verified'?: bool, 'marketing_consent'?: mixed, 'merchant_id': string, 'metadata'?: mixed, 'name': string|null, 'on_account'?: mixed, 'origin'?: string, 'phone': string|null, 'price_list_id': string|null, 'purchases'?: mixed, 'receivables'?: mixed, 'segment': string|null, 'shipping_address': mixed, 'status': string, 'tax_exempt'?: bool, 'tax_identity': mixed, 'test_clock_id'?: string, 'updated_at': string, 'version': int, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CustomerCreatedInstalledMerchantsEventDataObject')); }
    /** The customer's default billing address: a copy of the address of the saved address marked is_default_billing. Read-only; change it through /v1/customers/{customer_id}/addresses. Flint taxes orders with no other tax location at this address. `null` when no saved address is the billing default. anyOf[1] (Value): {@see Address}. A postal address. Every address has country. Addresses Flint checked as complete (customer and saved addresses, merchant, location, invoice, order delivery destination, tax identity, fulfillment recipient and pickup addresses) always have line1 and city, and US ones always have state and postal_code. Delivery quote destinations, buyer locations and postal-code tax locations hold only what was provided, such as postal_code and country. anyOf[2] (Value): null.
     * @return Address|null
     */
    public function getBillingAddress(): Address|null { return $this->get('billing_address'); }
    public function hasBillingAddress(): bool { return $this->has('billing_address'); }
    /** RFC3339 timestamp. Format: date-time.
     * @return string
     */
    public function getCreatedAt(): string { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** Unique identifier for this customer, prefixed `cus_`.
     * @return string
     */
    public function getCustomerId(): string { return $this->get('customer_id'); }
    public function hasCustomerId(): bool { return $this->has('customer_id'); }
    /** When this person became your customer. Null when unset. Available on merchant responses. Format: date-time.
     * @return string|null
     */
    public function getCustomerSinceAt(): string|null { return $this->get('customer_since_at'); }
    public function hasCustomerSinceAt(): bool { return $this->has('customer_since_at'); }
    /** ID of the invoice payment term that applies to this customer's invoices created with `payment_due.type` set to `customer_default`. Absent when none is set.
     * @return ?string
     */
    public function getDefaultInvoicePaymentTermId(): ?string { return $this->get('default_invoice_payment_term_id'); }
    public function hasDefaultInvoicePaymentTermId(): bool { return $this->has('default_invoice_payment_term_id'); }
    /** Present only when `expand` includes `default_payment_method`; `null` when expanded and there is no related payment method. anyOf[1] (Value): {@see ExpandedPaymentMethodSummary}. A payment method's summary fields, including type, status, and card details, returned when the payment method is expanded. anyOf[2] (Value): null.
     * @return ExpandedPaymentMethodSummary|null
     */
    public function getDefaultPaymentMethod(): ExpandedPaymentMethodSummary|null { return $this->get('default_payment_method'); }
    public function hasDefaultPaymentMethod(): bool { return $this->has('default_payment_method'); }
    /** ID of the customer's default off-session payment method. Existing subscriptions keep their own payment_method_id when the default changes. `null` when none is set.
     * @return string|null
     */
    public function getDefaultPaymentMethodId(): string|null { return $this->get('default_payment_method_id'); }
    public function hasDefaultPaymentMethodId(): bool { return $this->has('default_payment_method_id'); }
    /** Customer email. `null` when the customer has none. Unique among the environment's customers.
     * @return string|null
     */
    public function getEmail(): string|null { return $this->get('email'); }
    public function hasEmail(): bool { return $this->has('email'); }
    /** Caller-owned identifier for this customer in an external system. `null` when none is set. Not returned to customer sessions. minLength: 1. maxLength: 255.
     * @return string|null
     */
    public function getExternalReferenceId(): string|null { return $this->get('external_reference_id'); }
    public function hasExternalReferenceId(): bool { return $this->has('external_reference_id'); }
    /** Internal note about this customer. `null` when none is set. Not returned to customer sessions.
     * @return string|null
     */
    public function getInternalNote(): string|null { return $this->get('internal_note'); }
    public function hasInternalNote(): bool { return $this->has('internal_note'); }
    /** Flag you set on the customer, for example after checking ID in store. Promotion and delivery rules can match it. Flint does not set it; it is unrelated to customer verifications, which prove a buyer controls an email address.
     * @return ?bool
     */
    public function getIsMerchantVerified(): ?bool { return $this->get('is_merchant_verified'); }
    public function hasIsMerchantVerified(): bool { return $this->has('is_merchant_verified'); }
    /** Current consent to receive the merchant’s marketing email. Absent until a grant is recorded. A withdrawal retains the grant evidence. The buyer's recorded consent to receive marketing email at a specific address.
     * @return ?MarketingConsent
     */
    public function getMarketingConsent(): ?MarketingConsent { return $this->get('marketing_consent'); }
    public function hasMarketingConsent(): bool { return $this->has('marketing_consent'); }
    /** ID of the merchant this resource belongs to.
     * @return string
     */
    public function getMerchantId(): string { return $this->get('merchant_id'); }
    public function hasMerchantId(): bool { return $this->has('merchant_id'); }
    /** Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them.
     * @return ?array<array-key, string>
     */
    public function getMetadata(): ?array { return $this->get('metadata'); }
    public function hasMetadata(): bool { return $this->has('metadata'); }
    /** Customer name. `null` when none is set.
     * @return string|null
     */
    public function getName(): string|null { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** The customer’s approval and credit limit for orders placed on account. The customer's on-account approval and credit limit.
     * @return ?CustomerOnAccount
     */
    public function getOnAccount(): ?CustomerOnAccount { return $this->get('on_account'); }
    public function hasOnAccount(): bool { return $this->has('on_account'); }
    /** `flint` for a customer created in Flint, or `imported` for a customer imported from your payment provider account. Value enum: "flint", "provider_dashboard", "imported".
     * @return ?string
     */
    public function getOrigin(): ?string { return $this->get('origin'); }
    public function hasOrigin(): bool { return $this->has('origin'); }
    /** Customer phone number. `null` when none is set.
     * @return string|null
     */
    public function getPhone(): string|null { return $this->get('phone'); }
    public function hasPhone(): bool { return $this->has('phone'); }
    /** ID of the customer's direct wholesale price list. `null` when none is set. An inactive list can be assigned but does not apply. Not returned to customer sessions. pattern: ^prl_[0-9A-HJKMNP-TV-Z]{26}$.
     * @return string|null
     */
    public function getPriceListId(): string|null { return $this->get('price_list_id'); }
    public function hasPriceListId(): bool { return $this->has('price_list_id'); }
    /** Paid order counts, most recent purchase, and settlement totals computed when read. Present when expand includes purchases. A customer’s paid order activity and settlement totals, computed when read.
     * @return ?CustomerPurchases
     */
    public function getPurchases(): ?CustomerPurchases { return $this->get('purchases'); }
    public function hasPurchases(): bool { return $this->has('purchases'); }
    /** What this customer owes you on invoices: the outstanding and overdue amounts, one balance per currency. Present only when `expand` includes `receivables`. A customer's receivable balances by currency and when they were observed.
     * @return ?CustomerReceivables
     */
    public function getReceivables(): ?CustomerReceivables { return $this->get('receivables'); }
    public function hasReceivables(): bool { return $this->has('receivables'); }
    /** Free-form label you assign, such as wholesale, so promotion and delivery rules can match groups of customers. It is not an ID; Flint does not check it against any resource. `null` when none is set. Not returned to customer sessions.
     * @return string|null
     */
    public function getSegment(): string|null { return $this->get('segment'); }
    public function hasSegment(): bool { return $this->has('segment'); }
    /** The customer's default shipping address: a copy of the address of the saved address marked is_default_shipping. Read-only; change it through /v1/customers/{customer_id}/addresses. Checkout prefills it. `null` when no saved address is the shipping default. anyOf[1] (Value): {@see Address}. A postal address. Every address has country. Addresses Flint checked as complete (customer and saved addresses, merchant, location, invoice, order delivery destination, tax identity, fulfillment recipient and pickup addresses) always have line1 and city, and US ones always have state and postal_code. Delivery quote destinations, buyer locations and postal-code tax locations hold only what was provided, such as postal_code and country. anyOf[2] (Value): null.
     * @return Address|null
     */
    public function getShippingAddress(): Address|null { return $this->get('shipping_address'); }
    public function hasShippingAddress(): bool { return $this->has('shipping_address'); }
    /** Where the customer is in the deletion lifecycle. Value enum: "active", "deletion_processing", "deleted".
     * @return string
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** Whether Flint treats this customer as exempt from tax on their orders, so it skips tax calculation for them. Not returned to customer sessions.
     * @return ?bool
     */
    public function getTaxExempt(): ?bool { return $this->get('tax_exempt'); }
    public function hasTaxExempt(): bool { return $this->has('tax_exempt'); }
    /** Legal name, registered address and tax IDs printed on this customer's invoices and credit notes. `null` when none is set. Always `null` for customer sessions. anyOf[1] (Value): {@see TaxIdentity}. Merchant-provided legal identity displayed on invoices and credit notes. Flint does not verify IDs. On a customer, automatic tax sends the tax ID for an EU, GB, AU or NZ destination to its tax provider, which can apply a reverse charge; other IDs do not change tax treatment. Tax IDs are an owned collection in display order; replacing the array requires the parent's expected_version. Existing entries retain their document_tax_id; omit an entry to remove it, or omit its ID to add one. anyOf[2] (Value): null.
     * @return TaxIdentity|null
     */
    public function getTaxIdentity(): TaxIdentity|null { return $this->get('tax_identity'); }
    public function hasTaxIdentity(): bool { return $this->has('tax_identity'); }
    /** ID of the test clock the customer was created on. The customer and its subscriptions read the clock's `frozen_at` as the current time. Present only for customers created on a test clock. Not returned to customer sessions.
     * @return ?string
     */
    public function getTestClockId(): ?string { return $this->get('test_clock_id'); }
    public function hasTestClockId(): bool { return $this->has('test_clock_id'); }
    /** RFC3339 timestamp. Format: date-time.
     * @return string
     */
    public function getUpdatedAt(): string { return $this->get('updated_at'); }
    public function hasUpdatedAt(): bool { return $this->has('updated_at'); }
    /** Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write. Format: uint64. minimum: 1.
     * @return int
     */
    public function getVersion(): int { return $this->get('version'); }
    public function hasVersion(): bool { return $this->has('version'); }
}

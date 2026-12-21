<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?OrderPaymentAttempt $active_payment_attempt
 * @property-read ?CheckoutBuyerContact $buyer_contact
 * @property-read ?CheckoutBuyerFields $buyer_fields
 * @property-read ?bool $can_apply_customer_prices
 * @property-read bool $can_apply_promotion_code
 * @property-read ?bool $can_identify_customer
 * @property-read ?bool $can_place_on_account
 * @property-read ?bool $can_retry_refunded_signup
 * @property-read ?bool $can_save_payment_method
 * @property-read ?bool $can_save_payment_method_with_phone
 * @property-read string $checkout_session_id
 * @property-read string|null $client_reference
 * @property-read ?string $closed_reason_message
 * @property-read string|null $completion_outcome
 * @property-read string $created_at
 * @property-read list<CheckoutSessionWithSecretCustomFieldAnswersItemText|CheckoutSessionWithSecretCustomFieldAnswersItemTextarea|CheckoutSessionWithSecretCustomFieldAnswersItemDropdown|CheckoutSessionWithSecretCustomFieldAnswersItemCheckbox|\stdClass>|null $custom_field_answers
 * @property-read ?array<array-key, string> $custom_field_values
 * @property-read ?list<CustomField> $custom_fields
 * @property-read ?CheckoutCustomTextConfig $custom_text
 * @property-read ExpandedCustomerSummary|null $customer
 * @property-read ?string $customer_account_url
 * @property-read ?string $customer_id
 * @property-read ?CheckoutCustomerPrefill $customer_prefill
 * @property-read ?CheckoutDerivedDeliveryResource $delivery
 * @property-read list<string> $delivery_method_ids
 * @property-read bool $delivery_selection_required
 * @property-read ?string $expires_at
 * @property-read ?int $expires_in_seconds
 * @property-read ?string $external_reference_id
 * @property-read ?CheckoutGiftCardChallenge $gift_card_challenge
 * @property-read ?LicenseKeyInventoryAvailability $inventory_availability
 * @property-read ?list<string> $inventory_reservation_ids
 * @property-read ExpandedInvoiceSummary|null $invoice
 * @property-read ?string $invoice_id
 * @property-read bool $is_in_recovery
 * @property-read ?CheckoutLegalConfig $legal
 * @property-read ?Image $merchant_icon
 * @property-read string $merchant_id
 * @property-read ?Image $merchant_logo
 * @property-read ?string $merchant_name
 * @property-read ?CheckoutMerchantSupport $merchant_support
 * @property-read ?array<array-key, string> $metadata
 * @property-read ?string $on_account_invoice_id
 * @property-read ?CheckoutOnAccountTerms $on_account_terms
 * @property-read string|null $on_account_unavailable_reason
 * @property-read ExpandedOrderSummary|null $order
 * @property-read ?string $order_id
 * @property-read ?string $page_origin
 * @property-read ?bool $pay_to_new_address_requires_verification
 * @property-read ?PaymentCollection $payment_collection
 * @property-read ?list<string> $payment_intent_ids
 * @property-read ?list<ExpandedPaymentIntentSummary> $payment_intents
 * @property-read ExpandedPaymentLinkSummary|null $payment_link
 * @property-read ?string $payment_link_id
 * @property-read ?Image $payment_link_image
 * @property-read ?CheckoutPaymentMethodSave $payment_method_save
 * @property-read ?string $payment_return_url
 * @property-read ?CheckoutPaymentConfig $payments
 * @property-read ?CheckoutSessionPlatformFee $platform_fee
 * @property-read ?PlatformFeeRule $platform_fee_rule
 * @property-read ?CheckoutPrefill $prefill
 * @property-read list<CheckoutProblemResource> $problems
 * @property-read ?CheckoutPromotionConfig $promotion_config
 * @property-read string|null $recovery_expires_at
 * @property-read ?string $recovery_payment_attempt_id
 * @property-read ?CheckoutRedirects $redirects
 * @property-read ?list<BuyerRefund> $refunds
 * @property-read ?bool $save_payment_method_requires_verification
 * @property-read ?list<string> $save_payment_method_types
 * @property-read ?SetupCollection $setup_collection
 * @property-read ?string $shop_id
 * @property-read ?bool $show_flint_mark
 * @property-read string $status
 * @property-read ?list<string> $subscription_ids
 * @property-read ?string $subscription_plan_id
 * @property-read ?CheckoutSubscriptionTerms $subscription_terms
 * @property-read ?string $superseding_checkout_session_id
 * @property-read ?list<string> $supported_actions
 * @property-read string $surface
 * @property-read ?CheckoutSessionTax $tax
 * @property-read ?string $terminal_reason
 * @property-read ?CheckoutTheme $theme
 * @property-read ?CheckoutTipConfig $tip
 * @property-read string $type
 * @property-read string $updated_at
 * @property-read ?string $url
 * @property-read int $version
 * @property-read ?string $checkout_auth_token
 * @property-read ?string $remembered_buyer_token
 * Presence-aware response; omitted optional fields return null. */
final class CheckoutSessionWithSecret extends Model {
    /** @param array{'active_payment_attempt'?: mixed, 'buyer_contact'?: mixed, 'buyer_fields'?: mixed, 'can_apply_customer_prices'?: bool, 'can_apply_promotion_code': bool, 'can_identify_customer'?: bool, 'can_place_on_account'?: bool, 'can_retry_refunded_signup'?: bool, 'can_save_payment_method'?: bool, 'can_save_payment_method_with_phone'?: bool, 'checkout_session_id': string, 'client_reference'?: string|null, 'closed_reason_message'?: string, 'completion_outcome'?: string|null, 'created_at': string, 'custom_field_answers'?: list<mixed>, 'custom_field_values'?: \stdClass, 'custom_fields'?: list<mixed>, 'custom_text'?: mixed, 'customer'?: mixed, 'customer_account_url'?: string, 'customer_id'?: string, 'customer_prefill'?: mixed, 'delivery'?: mixed, 'delivery_method_ids': list<string>, 'delivery_selection_required': bool, 'expires_at'?: string, 'expires_in_seconds'?: int, 'external_reference_id'?: string, 'gift_card_challenge'?: mixed, 'inventory_availability'?: mixed, 'inventory_reservation_ids'?: list<string>, 'invoice'?: mixed, 'invoice_id'?: string, 'is_in_recovery': bool, 'legal'?: mixed, 'merchant_icon'?: mixed, 'merchant_id': string, 'merchant_logo'?: mixed, 'merchant_name'?: string, 'merchant_support'?: mixed, 'metadata'?: mixed, 'on_account_invoice_id'?: string, 'on_account_terms'?: mixed, 'on_account_unavailable_reason'?: string|null, 'order'?: mixed, 'order_id'?: string, 'page_origin'?: string, 'pay_to_new_address_requires_verification'?: bool, 'payment_collection'?: mixed, 'payment_intent_ids'?: list<string>, 'payment_intents'?: list<mixed>, 'payment_link'?: mixed, 'payment_link_id'?: string, 'payment_link_image'?: mixed, 'payment_method_save'?: mixed, 'payment_return_url'?: string, 'payments'?: mixed, 'platform_fee'?: mixed, 'platform_fee_rule'?: mixed, 'prefill'?: mixed, 'problems': list<mixed>, 'promotion_config'?: mixed, 'recovery_expires_at'?: string|null, 'recovery_payment_attempt_id'?: string, 'redirects'?: mixed, 'refunds'?: list<mixed>, 'save_payment_method_requires_verification'?: bool, 'save_payment_method_types'?: list<string>, 'setup_collection'?: mixed, 'shop_id'?: string, 'show_flint_mark'?: bool, 'status': string, 'subscription_ids'?: list<string>, 'subscription_plan_id'?: string, 'subscription_terms'?: mixed, 'superseding_checkout_session_id'?: string, 'supported_actions'?: list<string>, 'surface': string, 'tax'?: mixed, 'terminal_reason'?: string, 'theme'?: mixed, 'tip'?: mixed, 'type': string, 'updated_at': string, 'url'?: string, 'version': int, 'checkout_auth_token'?: string, 'remembered_buyer_token'?: string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CheckoutSessionWithSecret')); }
    /** The payment attempt now collecting this checkout's order, the same attempt as the order's active_payment_attempt. Read it to recover after losing a pay response, and resume it only when is_resumable is true. Omitted when no attempt is active. Pending actions that open a URL are left out; the pay response carries them. An attempt to pay an order.
     * @return ?OrderPaymentAttempt
     */
    public function getActivePaymentAttempt(): ?OrderPaymentAttempt { return $this->get('active_payment_attempt'); }
    public function hasActivePaymentAttempt(): bool { return $this->has('active_payment_attempt'); }
    /** Contact the buyer entered in checkout before paying, saved with the session's checkout credential. Separate from merchant-supplied prefill and customer_prefill from the customer record. Omitted until the buyer saves or clears a field. When a checkout session payment omits buyer_contact.email or buyer_contact.phone, Flint uses these values. Flint clears the contact 30 days after the session ends, and when a customer linked to the session is deleted. Buyer contact supplied with payment or saved during checkout.
     * @return ?CheckoutBuyerContact
     */
    public function getBuyerContact(): ?CheckoutBuyerContact { return $this->get('buyer_contact'); }
    public function hasBuyerContact(): bool { return $this->has('buyer_contact'); }
    /** What checkout asks the buyer for. Address and contact requirements use your checkout settings when omitted. Company name collection and marketing opt-in are off unless configured here.
     * @return ?CheckoutBuyerFields
     */
    public function getBuyerFields(): ?CheckoutBuyerFields { return $this->get('buyer_fields'); }
    public function hasBuyerFields(): bool { return $this->has('buyer_fields'); }
    /** Whether the order is eligible for repricing and the merchant has an active price list with at least one price. This flag is independent of the buyer's email. Returned only to the checkout credential. Returned only to the checkout credential; never in webhook payloads.
     * @return ?bool
     */
    public function getCanApplyCustomerPrices(): ?bool { return $this->get('can_apply_customer_prices'); }
    public function hasCanApplyCustomerPrices(): bool { return $this->has('can_apply_customer_prices'); }
    /** Whether to offer promotion-code entry now. True only while the session is open, is not in recovery, and merchant promotion policy allows codes. An explicit promotion_config.codes_enabled wins; null offers entry only when this merchant has an active code promotion whose schedule includes now, in the session's environment. Recomputed on each read. This hint does not change code admission: checkout lifecycle, promotion_config, and merchant policy still apply.
     * @return bool
     */
    public function getCanApplyPromotionCode(): bool { return $this->get('can_apply_promotion_code'); }
    public function hasCanApplyPromotionCode(): bool { return $this->has('can_apply_promotion_code'); }
    /** Whether this open checkout can request an identify_customer email code. The order and the calling credential have no customer, and email verification is available. Returned only to the checkout credential. Returned only to the checkout credential; never in webhook payloads.
     * @return ?bool
     */
    public function getCanIdentifyCustomer(): ?bool { return $this->get('can_identify_customer'); }
    public function hasCanIdentifyCustomer(): bool { return $this->has('can_identify_customer'); }
    /** Whether the buyer is eligible to order on account with this credential. The order is ready to place on account now when supported_actions includes place_on_account. Present when payments.on_account_enabled is true. Returned only to the checkout credential; never in webhook payloads.
     * @return ?bool
     */
    public function getCanPlaceOnAccount(): ?bool { return $this->get('can_place_on_account'); }
    public function hasCanPlaceOnAccount(): bool { return $this->has('can_place_on_account'); }
    /** True when this open checkout can offer another card for an unpaid subscription signup after the earlier payment was fully refunded. Omitted when the buyer cannot retry or when Flint cannot read eligibility. Present only on single-session GET responses. PayOrder verifies the refund before accepting a new payment. Returned only to the checkout credential; never in webhook payloads.
     * @return ?bool
     */
    public function getCanRetryRefundedSignup(): ?bool { return $this->get('can_retry_refunded_signup'); }
    public function hasCanRetryRefundedSignup(): bool { return $this->has('can_retry_refunded_signup'); }
    /** Whether checkout offers the buyer the option to save the card they type for faster checkout at this merchant. When true, PayOrder accepts save_payment_method: true for one newly collected card. False when the merchant turned checkout.saved_payment_details off, customer accounts are merchant hosted, card is not an available payment option, the checkout collects an invoice, a subscription, or a return, or the checkout acts for no customer and Flint cannot email the buyer a verification code. Returned only to the checkout credential; never in webhook payloads.
     * @return ?bool
     */
    public function getCanSavePaymentMethod(): ?bool { return $this->get('can_save_payment_method'); }
    public function hasCanSavePaymentMethod(): bool { return $this->has('can_save_payment_method'); }
    /** Whether the buyer can save the card they type by giving a US or Canadian mobile phone number with the payment, in save_payment_method_phone on POST /v1/orders/{order_id}/pay, and confirming it with a texted code after paying. True while Flint can send texts and either save_payment_method_requires_verification is true, so the number replaces confirming an email before paying, or the checkout acts for the customer whose email the buyer confirmed with this credential, so the number joins that customer's saved details once the buyer confirms it. Returned only to the checkout credential; never in webhook payloads.
     * @return ?bool
     */
    public function getCanSavePaymentMethodWithPhone(): ?bool { return $this->get('can_save_payment_method_with_phone'); }
    public function hasCanSavePaymentMethodWithPhone(): bool { return $this->has('can_save_payment_method_with_phone'); }
    /** Unique identifier for this checkout session, prefixed `cs_`.
     * @return string
     */
    public function getCheckoutSessionId(): string { return $this->get('checkout_session_id'); }
    public function hasCheckoutSessionId(): bool { return $this->has('checkout_session_id'); }
    /** Your server sets this reference when it creates the checkout session or order. For checkout started from a payment link or shop, the buyer's browser sets it. Treat a browser-supplied reference as a claim and verify it before using it to identify the buyer. `null` when no reference was set. Available only to merchant credentials and in webhooks. Always present with merchant credentials. minLength: 1. maxLength: 255.
     * @return string|null
     */
    public function getClientReference(): string|null { return $this->get('client_reference'); }
    public function hasClientReference(): bool { return $this->has('client_reference'); }
    /** The note supplied when the checkout session was closed.
     * @return ?string
     */
    public function getClosedReasonMessage(): ?string { return $this->get('closed_reason_message'); }
    public function hasClosedReasonMessage(): bool { return $this->has('closed_reason_message'); }
    /** The buyer's outcome, derived from the session status and its active payment attempt. Null when the buyer has not finished or the session ended without payment. payment_intent.processing and payment_intent.payment_failed signal changes while a payment is settling, without advancing the session version. Value enum: "paid", "partially_paid", "placed_on_account", "processing", null.
     * @return string|null
     */
    public function getCompletionOutcome(): string|null { return $this->get('completion_outcome'); }
    public function hasCompletionOutcome(): bool { return $this->has('completion_outcome'); }
    /** RFC3339 timestamp. Format: date-time.
     * @return string
     */
    public function getCreatedAt(): string { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** Saved answers in question order. An unchecked checkbox appears as false when that answer was saved. For payment link sessions, these are the answers recorded on the order when the link was resolved. Empty when there are no answers or the answers were erased. Returned only to merchant credentials; omitted for buyer credentials. Always present with merchant credentials. maxItems: 20. [] (Value): {@see CustomFieldAnswer}. One answer to a checkout session or payment link question. `custom_field_type` determines the type of `value`.
     * @return list<CheckoutSessionWithSecretCustomFieldAnswersItemText|CheckoutSessionWithSecretCustomFieldAnswersItemTextarea|CheckoutSessionWithSecretCustomFieldAnswersItemDropdown|CheckoutSessionWithSecretCustomFieldAnswersItemCheckbox|\stdClass>|null
     */
    public function getCustomFieldAnswers(): ?array { return $this->get('custom_field_answers'); }
    public function hasCustomFieldAnswers(): bool { return $this->has('custom_field_answers'); }
    /** Saved answers keyed by question key. Checkbox answers are strings, either true or false. Flint masks stored card numbers to the last four digits. Returned only to the checkout credential; never in webhook payloads. * (Value): string. minLength: 1. maxLength: 4096.
     * @return ?array<array-key, string>
     */
    public function getCustomFieldValues(): ?array { return $this->get('custom_field_values'); }
    public function hasCustomFieldValues(): bool { return $this->has('custom_field_values'); }
    /** Questions defined for this session, in display order. Returns an empty list when there are no session questions. Older stored responses and webhook payloads may omit this field. maxItems: 20. [] (Value): {@see CustomField}. A question for the buyer during checkout. The key identifies the answer and the array determines display order.
     * @return ?list<CustomField>
     */
    public function getCustomFields(): ?array { return $this->get('custom_fields'); }
    public function hasCustomFields(): bool { return $this->has('custom_fields'); }
    /** The custom text this session shows in checkout. Custom text shown in checkout: an order summary message and a shipping address label.
     * @return ?CheckoutCustomTextConfig
     */
    public function getCustomText(): ?CheckoutCustomTextConfig { return $this->get('custom_text'); }
    public function hasCustomText(): bool { return $this->has('custom_text'); }
    /** Present only when `expand` includes `customer`; `null` when expanded and there is no related customer. anyOf[1] (Value): {@see ExpandedCustomerSummary}. A customer's summary fields, returned in place of a customer ID when the customer is expanded. anyOf[2] (Value): null.
     * @return ExpandedCustomerSummary|null
     */
    public function getCustomer(): ExpandedCustomerSummary|null { return $this->get('customer'); }
    public function hasCustomer(): bool { return $this->has('customer'); }
    /** The store's customer account, where the buyer can see this purchase and manage a subscription it starts. A stable link that opens the account wherever the merchant's `customer_account` settings put it; the buyer signs in there if needed. Pass it as Apple Pay's `managementURL` for a subscription. Omitted from webhooks, and when the account can't be resolved. Format: uri.
     * @return ?string
     */
    public function getCustomerAccountUrl(): ?string { return $this->get('customer_account_url'); }
    public function hasCustomerAccountUrl(): bool { return $this->has('customer_account_url'); }
    /** The customer of the session's order. Omitted when the order has none. A checkout credential issued for this session acts for this customer. Add expand=customer to include the customer.
     * @return ?string
     */
    public function getCustomerId(): ?string { return $this->get('customer_id'); }
    public function hasCustomerId(): bool { return $this->has('customer_id'); }
    /** Contact and default addresses of the customer the checkout acts for, with the recipient name on its default shipping address: the customer the merchant created the session for, or the customer whose email the buyer confirmed in it. Present on GET and PATCH responses while the session is open and acts for a customer. Separate from merchant-supplied prefill and buyer_contact saved by the buyer. Returned only to the checkout credential; never in webhook payloads. Details the buyer's checkout can prefill from the customer it acts for.
     * @return ?CheckoutCustomerPrefill
     */
    public function getCustomerPrefill(): ?CheckoutCustomerPrefill { return $this->get('customer_prefill'); }
    public function hasCustomerPrefill(): bool { return $this->has('customer_prefill'); }
    /** Current delivery choices for Flint-owned pricing. External pricing reports requires_explicit_quote; reading this field does not request a delivery quote. Omitted when the session is not open, has no order, or Flint cannot read its delivery. The delivery options Flint derived for a checkout as a buyer sees them: choice groups, input requirements, and evaluation status.
     * @return ?CheckoutDerivedDeliveryResource
     */
    public function getDelivery(): ?CheckoutDerivedDeliveryResource { return $this->get('delivery'); }
    public function hasDelivery(): bool { return $this->has('delivery'); }
    /** Immutable delivery method assignment captured when the checkout was created. [] (Value): string.
     * @return list<string>
     */
    public function getDeliveryMethodIds(): array { return $this->get('delivery_method_ids'); }
    public function hasDeliveryMethodIds(): bool { return $this->has('delivery_method_ids'); }
    /** Whether the order has at least one remaining quote-resolved fulfillment choice that must be selected before payment.
     * @return bool
     */
    public function getDeliverySelectionRequired(): bool { return $this->get('delivery_selection_required'); }
    public function hasDeliverySelectionRequired(): bool { return $this->has('delivery_selection_required'); }
    /** RFC3339 timestamp. Format: date-time.
     * @return ?string
     */
    public function getExpiresAt(): ?string { return $this->get('expires_at'); }
    public function hasExpiresAt(): bool { return $this->has('expires_at'); }
    /** The lifetime the session got. expires_at is its deadline. Omitted for invoice sessions, which take their deadline from the invoice. Format: int64.
     * @return ?int
     */
    public function getExpiresInSeconds(): ?int { return $this->get('expires_in_seconds'); }
    public function hasExpiresInSeconds(): bool { return $this->has('expires_in_seconds'); }
    /** Caller-owned identifier for this resource in an external system. maxLength: 255.
     * @return ?string
     */
    public function getExternalReferenceId(): ?string { return $this->get('external_reference_id'); }
    public function hasExternalReferenceId(): bool { return $this->has('external_reference_id'); }
    /** Where the buyer completes a gift card challenge for this checkout. Returned on single-session reads, session create and update responses, checkout launch results, and customer verification confirmation results while the session is open and can show the challenge. Omitted from lists, webhooks, expanded resources, and delivery selection results. A URL to load in an iframe when applying a gift card returns `GIFT_CARD_CHALLENGE_REQUIRED`.
     * @return ?CheckoutGiftCardChallenge
     */
    public function getGiftCardChallenge(): ?CheckoutGiftCardChallenge { return $this->get('gift_card_challenge'); }
    public function hasGiftCardChallenge(): bool { return $this->has('gift_card_challenge'); }
    /** Stock for order lines that use imported license keys. Returned when reading an open or partially paid checkout session or launching an open session, while the order remains open and has not been paid in full. Keys held for the order count as available. For each pool, Flint divides available keys by the most keys any one line needs per unit, then rounds down. Components of a bundle that use the same pool count together. Flint checks each pool against the order's total demand. It reports the pool with the fewest purchase units within the highest-priority status, in order of out_of_stock, low_stock, then in_stock. This check holds no stock. Current stock of imported license keys for a purchase. Generated keys have no pool stock limit.
     * @return ?LicenseKeyInventoryAvailability
     */
    public function getInventoryAvailability(): ?LicenseKeyInventoryAvailability { return $this->get('inventory_availability'); }
    public function hasInventoryAvailability(): bool { return $this->has('inventory_availability'); }
    /** Immutable cart hold IDs authorized by the merchant at session creation. Omitted when empty and from checkout-credential responses. Buyer and merchant delivery requests that omit IDs use eligible bound holds; explicit merchant IDs replace the binding for that request. First adopter wins when sessions share a hold. Invalidated or otherwise ended sessions cannot adopt stock, and replacements never inherit the binding. Unused cart units retain their own release and expiration lifecycle. [] (Value): string.
     * @return ?list<string>
     */
    public function getInventoryReservationIds(): ?array { return $this->get('inventory_reservation_ids'); }
    public function hasInventoryReservationIds(): bool { return $this->has('inventory_reservation_ids'); }
    /** Present only when `expand` includes `invoice`; `null` when expanded and there is no related invoice. anyOf[1] (Value): {@see ExpandedInvoiceSummary}. An invoice's summary fields, including status, due date, and paid, outstanding, and refunded amounts, returned when the invoice is expanded. anyOf[2] (Value): null.
     * @return ExpandedInvoiceSummary|null
     */
    public function getInvoice(): ExpandedInvoiceSummary|null { return $this->get('invoice'); }
    public function hasInvoice(): bool { return $this->has('invoice'); }
    /** ID of the invoice a session of type invoice collects payment for.
     * @return ?string
     */
    public function getInvoiceId(): ?string { return $this->get('invoice_id'); }
    public function hasInvoiceId(): bool { return $this->has('invoice_id'); }
    /** Whether the checkout is in its payment recovery window after its deadline. The checkout credential can recover only an attempt it started. Merchant reads can also report a merchant-started attempt.
     * @return bool
     */
    public function getIsInRecovery(): bool { return $this->get('is_in_recovery'); }
    public function hasIsInRecovery(): bool { return $this->has('is_in_recovery'); }
    /** The terms and policy links this session shows the buyer, and whether the buyer must accept the terms. Legal settings for a checkout: whether buyers must accept terms, and links to the terms, refund policy, shipping policy, and contract.
     * @return ?CheckoutLegalConfig
     */
    public function getLegal(): ?CheckoutLegalConfig { return $this->get('legal'); }
    public function hasLegal(): bool { return $this->has('legal'); }
    /** The merchant's square icon, shown in browser tabs and compact headers. Returned by `GET /v1/checkout-sessions/{checkout_session_id}` when the merchant has one; other responses and webhooks omit it. An image with its URL, size, and alt text.
     * @return ?Image
     */
    public function getMerchantIcon(): ?Image { return $this->get('merchant_icon'); }
    public function hasMerchantIcon(): bool { return $this->has('merchant_icon'); }
    /** ID of the merchant this resource belongs to.
     * @return string
     */
    public function getMerchantId(): string { return $this->get('merchant_id'); }
    public function hasMerchantId(): bool { return $this->has('merchant_id'); }
    /** The merchant's logo. Returned by `GET /v1/checkout-sessions/{checkout_session_id}` when the merchant has one; other responses and webhooks omit it. An image with its URL, size, and alt text.
     * @return ?Image
     */
    public function getMerchantLogo(): ?Image { return $this->get('merchant_logo'); }
    public function hasMerchantLogo(): bool { return $this->has('merchant_logo'); }
    /** The merchant's business name, which hosted checkout shows when `theme.title` is unset. Reads `Merchant` when the merchant has not set a business name. Returned by `GET /v1/checkout-sessions/{checkout_session_id}`; other responses and webhooks omit it.
     * @return ?string
     */
    public function getMerchantName(): ?string { return $this->get('merchant_name'); }
    public function hasMerchantName(): bool { return $this->has('merchant_name'); }
    /** How the buyer can reach the merchant for help: the support email, phone, and URL the merchant set. Present on GET and PATCH responses when the merchant set at least one of them. Show it where your checkout tells the buyer to contact the merchant, such as an expired or closed checkout, or your receipt. Returned only to the checkout credential; never in webhook payloads. The merchant's support contact. Each field is omitted when the merchant has not set it.
     * @return ?CheckoutMerchantSupport
     */
    public function getMerchantSupport(): ?CheckoutMerchantSupport { return $this->get('merchant_support'); }
    public function hasMerchantSupport(): bool { return $this->has('merchant_support'); }
    /** Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them.
     * @return ?array<array-key, string>
     */
    public function getMetadata(): ?array { return $this->get('metadata'); }
    public function hasMetadata(): bool { return $this->has('metadata'); }
    /** ID of the invoice Flint issued when the buyer placed the order on account.
     * @return ?string
     */
    public function getOnAccountInvoiceId(): ?string { return $this->get('on_account_invoice_id'); }
    public function hasOnAccountInvoiceId(): bool { return $this->has('on_account_invoice_id'); }
    /** The invoice terms shown to the buyer. Present when can_place_on_account is true, or after placement when the credential acts for the customer and the terms are available. If the placement response omits them, read the placed checkout session to retrieve them. Returned only to the checkout credential; never in webhook payloads. Invoice terms for an eligible on-account order.
     * @return ?CheckoutOnAccountTerms
     */
    public function getOnAccountTerms(): ?CheckoutOnAccountTerms { return $this->get('on_account_terms'); }
    public function hasOnAccountTerms(): bool { return $this->has('on_account_terms'); }
    /** The first reason this credential cannot place the order on account. Null when can_place_on_account is true. Present when payments.on_account_enabled is true. Returned only to the checkout credential; never in webhook payloads. Value enum: "verification_required", "customer_not_approved", "payment_terms_missing", "customer_email_missing", "order_not_eligible", "gift_card_applied", "currency_not_supported", "credit_limit_exceeded", "payment_in_progress", null.
     * @return string|null
     */
    public function getOnAccountUnavailableReason(): string|null { return $this->get('on_account_unavailable_reason'); }
    public function hasOnAccountUnavailableReason(): bool { return $this->has('on_account_unavailable_reason'); }
    /** Present only when `expand` includes `order`; `null` when expanded and there is no related order. anyOf[1] (Value): {@see ExpandedOrderSummary}. An order's summary fields, including status, payment and refund status, and pricing and settlement amounts, returned when the order is expanded. anyOf[2] (Value): null.
     * @return ExpandedOrderSummary|null
     */
    public function getOrder(): ExpandedOrderSummary|null { return $this->get('order'); }
    public function hasOrder(): bool { return $this->has('order'); }
    /** ID of the order the session collects payment for, fixed at creation. Absent when the session has no order.
     * @return ?string
     */
    public function getOrderId(): ?string { return $this->get('order_id'); }
    public function hasOrderId(): bool { return $this->has('order_id'); }
    /** Origin of the merchant's page for this headless or embedded checkout. Omitted when unset.
     * @return ?string
     */
    public function getPageOrigin(): ?string { return $this->get('page_origin'); }
    public function hasPageOrigin(): bool { return $this->has('page_origin'); }
    /** Whether at least one saved card this checkout lists would be refused for the current delivery destination because the paying credential last confirmed a code more than 15 minutes ago. Request a code with purpose pay_to_new_address, without email or channel, and confirm it with this credential before paying. A Flint wallet card can still pay to an address in that wallet while this is true for a store saved card. Pickup and orders that ship nothing never require this verification. Returned only to the checkout credential. Returned only to the checkout credential; never in webhook payloads.
     * @return ?bool
     */
    public function getPayToNewAddressRequiresVerification(): ?bool { return $this->get('pay_to_new_address_requires_verification'); }
    public function hasPayToNewAddressRequiresVerification(): bool { return $this->has('pay_to_new_address_requires_verification'); }
    /** Guidance for collecting a payment source. Checkout-credential reads include it only while the session is open. Returned only to the checkout credential; never in webhook payloads. Client-side details for collecting payment from the buyer, such as the Stripe settings to initialize Stripe.js.
     * @return ?PaymentCollection
     */
    public function getPaymentCollection(): ?PaymentCollection { return $this->get('payment_collection'); }
    public function hasPaymentCollection(): bool { return $this->has('payment_collection'); }
    /** IDs of the payment intents for the session's order. Absent when the order has none. [] (Value): string.
     * @return ?list<string>
     */
    public function getPaymentIntentIds(): ?array { return $this->get('payment_intent_ids'); }
    public function hasPaymentIntentIds(): bool { return $this->has('payment_intent_ids'); }
    /** Present only when `expand` includes `payment_intents`: summaries of the payment intents in `payment_intent_ids`. [] (Value): {@see ExpandedPaymentIntentSummary}. A payment intent's summary fields, including amount, status, and capture method, returned when the payment intent is expanded.
     * @return ?list<ExpandedPaymentIntentSummary>
     */
    public function getPaymentIntents(): ?array { return $this->get('payment_intents'); }
    public function hasPaymentIntents(): bool { return $this->has('payment_intents'); }
    /** Present only when `expand` includes `payment_link`; `null` when expanded and there is no related payment link. anyOf[1] (Value): {@see ExpandedPaymentLinkSummary}. A payment link's summary fields, including name, type, status, and URL, returned when the payment link is expanded. anyOf[2] (Value): null.
     * @return ExpandedPaymentLinkSummary|null
     */
    public function getPaymentLink(): ExpandedPaymentLinkSummary|null { return $this->get('payment_link'); }
    public function hasPaymentLink(): bool { return $this->has('payment_link'); }
    /** ID of the payment link that started this session. Omitted from buyer reads when the session has ended after a failed bank payment. Also absent for sessions created without a payment link.
     * @return ?string
     */
    public function getPaymentLinkId(): ?string { return $this->get('payment_link_id'); }
    public function hasPaymentLinkId(): bool { return $this->has('payment_link_id'); }
    /** The current image of the payment link that opened this session. Returned by `GET /v1/checkout-sessions/{checkout_session_id}` when that link has an image; other responses and webhooks omit it. An image with its URL, size, and alt text.
     * @return ?Image
     */
    public function getPaymentLinkImage(): ?Image { return $this->get('payment_link_image'); }
    public function hasPaymentLinkImage(): bool { return $this->has('payment_link_image'); }
    /** The card the buyer saved pending with this checkout's payment, and whether they confirmed it. Present on GET and PATCH responses after a payment that paid the order in full, or that was approved for the merchant to capture later, and saved a card this way. Without a number, confirmation requires an emailed code. A checkout whose payment is approved stays open until the capture. Returned only to the checkout credential; never in webhook payloads. A card the buyer saved with this checkout's payment that waits for a code. It works for nothing until the buyer confirms it with a code: request one with POST /v1/checkout-sessions/{checkout_session_id}/customer-verifications and purpose confirm_saved_payment_method.
     * @return ?CheckoutPaymentMethodSave
     */
    public function getPaymentMethodSave(): ?CheckoutPaymentMethodSave { return $this->get('payment_method_save'); }
    public function hasPaymentMethodSave(): bool { return $this->has('payment_method_save'); }
    /** Absolute HTTPS URL where Flint sends the buyer after a redirect payment such as Affirm. For headless checkout it is required when the session offers Affirm. For embedded checkout it is optional and must be on page_origin. Use Punycode for internationalized hostnames on embedded checkout. Read the session there to show the result. Use a URL without credentials, a query, or a fragment, such as https://shop.example.com/return/sub_123. Test mode also accepts HTTP loopback URLs. For embedded checkout this includes names ending in .localhost. Up to 2,048 characters. Format: uri. maxLength: 2048.
     * @return ?string
     */
    public function getPaymentReturnUrl(): ?string { return $this->get('payment_return_url'); }
    public function hasPaymentReturnUrl(): bool { return $this->has('payment_return_url'); }
    /** Configured payment options for merchant credentials; currently available payment options for the checkout credential. Payment settings for a checkout: the enabled payment options and a note shown with payment.
     * @return ?CheckoutPaymentConfig
     */
    public function getPayments(): ?CheckoutPaymentConfig { return $this->get('payments'); }
    public function hasPayments(): bool { return $this->has('payments'); }
    /** The platform fee the partner app requested when it created the session with an install token. Each payment intent the session creates carries its own platform_fee, lowered to fit that payment. Absent when the session has none. The platform fee the partner app requested when it created the session. Each payment the session creates carries its own platform_fee, lowered to fit that payment.
     * @return ?CheckoutSessionPlatformFee
     */
    public function getPlatformFee(): ?CheckoutSessionPlatformFee { return $this->get('platform_fee'); }
    public function hasPlatformFee(): bool { return $this->has('platform_fee'); }
    /** The platform fee rule that the session was created with. The rule that sets the platform fee for each payment.
     * @return ?PlatformFeeRule
     */
    public function getPlatformFeeRule(): ?PlatformFeeRule { return $this->get('platform_fee_rule'); }
    public function hasPlatformFeeRule(): bool { return $this->has('platform_fee_rule'); }
    /** Contact details and addresses to fill in for the buyer, who can change them. For a customer with saved addresses, Flint fills in any address you leave out, and reads include it. With quick_pay or subscription_plan and automatic tax on, a prefilled address sets the order's tax location. Not changed by what the buyer types; for that, read buyer_contact. customer_prefill is what the checkout credential reads from the customer record.
     * @return ?CheckoutPrefill
     */
    public function getPrefill(): ?CheckoutPrefill { return $this->get('prefill'); }
    public function hasPrefill(): bool { return $this->has('prefill'); }
    /** Named conditions that affect checkout completion. Follow each problem's remediation action instead of reconstructing delivery lifecycle rules in the client. payment_in_progress means another payment for the order must finish before this checkout can complete. When Flint cannot read the checkout's delivery, the read still succeeds and reports delivery_unreadable; its remediation says whether reading the session again can succeed, and its next action's reason_code names the error. [] (Value): {@see CheckoutProblemResource}. A problem with a checkout session, such as a stale delivery selection, with its `code`, whether it blocks completion, and remediation.
     * @return list<CheckoutProblemResource>
     */
    public function getProblems(): array { return $this->get('problems'); }
    public function hasProblems(): bool { return $this->has('problems'); }
    /** Whether automatic promotions apply to this session and whether the buyer can enter promotion codes. Promotion settings for a checkout: whether automatic promotions apply and whether the buyer can apply promotion codes.
     * @return ?CheckoutPromotionConfig
     */
    public function getPromotionConfig(): ?CheckoutPromotionConfig { return $this->get('promotion_config'); }
    public function hasPromotionConfig(): bool { return $this->has('promotion_config'); }
    /** When the restricted payment-attempt recovery window ends. `null` when the session has no recovery window. Format: date-time.
     * @return string|null
     */
    public function getRecoveryExpiresAt(): string|null { return $this->get('recovery_expires_at'); }
    public function hasRecoveryExpiresAt(): bool { return $this->has('recovery_expires_at'); }
    /** The payment attempt in the recovery window. Only merchant reads report a merchant-started attempt.
     * @return ?string
     */
    public function getRecoveryPaymentAttemptId(): ?string { return $this->get('recovery_payment_attempt_id'); }
    public function hasRecoveryPaymentAttemptId(): bool { return $this->has('recovery_payment_attempt_id'); }
    /** Where Flint Checkout sends the buyer. For embedded checkout, only success_url is accepted and it must be on page_origin. Embedded checkout reports cancel and expiry to the opening page through events. For headless checkout, use payment_return_url. Where hosted checkout sends the buyer. Not allowed when surface is headless; use payment_return_url.
     * @return ?CheckoutRedirects
     */
    public function getRedirects(): ?CheckoutRedirects { return $this->get('redirects'); }
    public function hasRedirects(): bool { return $this->has('redirects'); }
    /** All buyer-visible refunds on this session’s order, including refunds made by the store. Uses the same buyer projection as /v1/me/refunds. Included on GET single-session reads as an array, with [] when there are none, and omitted from other responses and webhooks. A failed refund with failure_reason refund_abandoned could not be completed: tell the buyer to contact the store to get their money back. [] (Value): {@see BuyerRefund}. Money returned against a collected payment.
     * @return ?list<BuyerRefund>
     */
    public function getRefunds(): ?array { return $this->get('refunds'); }
    public function hasRefunds(): bool { return $this->has('refunds'); }
    /** Whether saving a new card or using saved cards needs the buyer to confirm their email with a code. A new card can be saved pending with the payment and confirmed on the receipt; using saved cards still needs the code before paying. True when can_save_payment_method is true and the checkout acts for no customer for this credential: the merchant created it without one, and either the buyer has not confirmed an email with this credential, or the customer whose email they confirmed has since changed that email or been deleted. A credential other than the one a confirmation returned, such as the hosted checkout link opened on another device, reads true. Send the code with POST /v1/checkout-sessions/{checkout_session_id}/customer-verifications. False while the checkout acts for a customer, and whenever can_save_payment_method is false. Returned only to the checkout credential; never in webhook payloads.
     * @return ?bool
     */
    public function getSavePaymentMethodRequiresVerification(): ?bool { return $this->get('save_payment_method_requires_verification'); }
    public function hasSavePaymentMethodRequiresVerification(): bool { return $this->has('save_payment_method_requires_verification'); }
    /** What save_payment_method keeps, present when can_save_payment_method is true: card, a card the buyer types into checkout. Show the save option with that payment method only. A pay request that sends save_payment_method: true with Apple Pay, Google Pay, a bank account, or Affirm, through a confirmation token created with setup_future_usage none, still pays, and its payment attempt's payment_method_save reports not_saved. The values can grow. Returned only to the checkout credential; never in webhook payloads. [] enum: "card". [] (Value): string.  Value enum: "card".
     * @return ?list<string>
     */
    public function getSavePaymentMethodTypes(): ?array { return $this->get('save_payment_method_types'); }
    public function hasSavePaymentMethodTypes(): bool { return $this->has('save_payment_method_types'); }
    /** Guidance for collecting a payment method to save. Checkout-credential reads include it only while the session is open. Returned only to the checkout credential; never in webhook payloads. Client guidance for saving a payment method on the merchant's connected account.
     * @return ?SetupCollection
     */
    public function getSetupCollection(): ?SetupCollection { return $this->get('setup_collection'); }
    public function hasSetupCollection(): bool { return $this->has('setup_collection'); }
    /** ID of the shop that started checkout.
     * @return ?string
     */
    public function getShopId(): ?string { return $this->get('shop_id'); }
    public function hasShopId(): bool { return $this->has('shop_id'); }
    /** Whether Flint's hosted pages show the Powered by Flint mark for this merchant. `false` when the merchant's agreement with Flint removes it. Returned by `GET /v1/checkout-sessions/{checkout_session_id}`; other responses and webhooks omit it.
     * @return ?bool
     */
    public function getShowFlintMark(): ?bool { return $this->get('show_flint_mark'); }
    public function hasShowFlintMark(): bool { return $this->has('show_flint_mark'); }
    /** Where the session is in its lifecycle. Only an `open` session accepts payment. `terminal_reason` says why a session that is not open ended. Value enum: "open", "paid", "partially_paid", "expired", "closed", "invalidated", "placed".
     * @return string
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** IDs of subscriptions created by this session. Empty until provisioning finishes and for sessions paid before Flint recorded this link. This list can change without a session event or version change. Subscribe to subscription.created for new links. [] (Value): string.
     * @return ?list<string>
     */
    public function getSubscriptionIds(): ?array { return $this->get('subscription_ids'); }
    public function hasSubscriptionIds(): bool { return $this->has('subscription_ids'); }
    /** ID of the subscription plan a session of type `subscription_plan` signs the buyer up for. Absent for other types.
     * @return ?string
     */
    public function getSubscriptionPlanId(): ?string { return $this->get('subscription_plan_id'); }
    public function hasSubscriptionPlanId(): bool { return $this->has('subscription_plan_id'); }
    /** Renewal terms a subscription checkout commits the buyer to. Frozen when the session's order was created, so later plan changes do not alter them. Absent when the checkout starts no subscription. Renewal terms a subscription checkout commits the buyer to. Frozen when the session's order was created, so later plan changes do not alter them.
     * @return ?CheckoutSubscriptionTerms
     */
    public function getSubscriptionTerms(): ?CheckoutSubscriptionTerms { return $this->get('subscription_terms'); }
    public function hasSubscriptionTerms(): bool { return $this->has('subscription_terms'); }
    /** ID of the session that replaced this one. Present when `terminal_reason` is `superseded`.
     * @return ?string
     */
    public function getSupersedingCheckoutSessionId(): ?string { return $this->get('superseding_checkout_session_id'); }
    public function hasSupersedingCheckoutSessionId(): bool { return $this->has('superseding_checkout_session_id'); }
    /** Lifecycle actions Flint accepts now, computed from stored checkout state without checking the caller's permissions. Contains close while open and place_on_account when the current customer and order qualify. Empty when the session ends. [] enum: "close", "place_on_account". [] (Value): string.  Value enum: "close", "place_on_account".
     * @return ?list<string>
     */
    public function getSupportedActions(): ?array { return $this->get('supported_actions'); }
    public function hasSupportedActions(): bool { return $this->has('supported_actions'); }
    /** How the buyer opens checkout. A hosted session opens from a Flint checkout link. An embedded session opens Flint Checkout from your page. A headless session uses your own checkout UI. Value enum: "hosted", "headless", "embedded".
     * @return string
     */
    public function getSurface(): string { return $this->get('surface'); }
    public function hasSurface(): bool { return $this->has('surface'); }
    /** The session's tax settings. Omitted when the session sets none. Tax settings of a checkout session: whether it collects tax and any tax location the merchant fixed.
     * @return ?CheckoutSessionTax
     */
    public function getTax(): ?CheckoutSessionTax { return $this->get('tax'); }
    public function hasTax(): bool { return $this->has('tax'); }
    /** Why the session ended. The checkout credential can still read its own closed, expired, or placed session. placed_on_account means the buyer placed the order and Flint issued its invoice. order_paid_elsewhere applies only to invalidated sessions when payment succeeds or partially succeeds outside the session. order_mutated applies when an edit closes or completes its order, or ends an invoice, return-resolution, or subscription-plan session. Other merchant edits keep hosted and headless sessions open. A session already past expires_at ends with expired before the edit is applied. Value enum: "payment_succeeded", "payment_partially_succeeded", "expired", "closed_by_merchant", "order_mutated", "superseded", "order_paid_elsewhere", "invoice_paid_elsewhere", "invoice_voided", "invoice_uncollectible", "invoice_balance_changed", "placed_on_account".
     * @return ?string
     */
    public function getTerminalReason(): ?string { return $this->get('terminal_reason'); }
    public function hasTerminalReason(): bool { return $this->has('terminal_reason'); }
    /** The theme checkout renders with: your branding settings, with the session's `title`, `primary_color`, and `accent_color` over them. A session sets only those three; the other fields come from branding settings. Omitted when neither sets a value. Colors, corner radius, font family, and title that style a checkout, taken from the session or link theme or the merchant's branding settings.
     * @return ?CheckoutTheme
     */
    public function getTheme(): ?CheckoutTheme { return $this->get('theme'); }
    public function hasTheme(): bool { return $this->has('theme'); }
    /** The tip options this session offers the buyer. Tip settings for a checkout: whether tips are enabled, the percent or fixed amount options, the default tip, and custom tips.
     * @return ?CheckoutTipConfig
     */
    public function getTip(): ?CheckoutTipConfig { return $this->get('tip'); }
    public function hasTip(): bool { return $this->has('tip'); }
    /** What the session collects payment for, fixed at creation. Value enum: "order", "quick_pay", "subscription_plan", "invoice", "payment_link", "shop".
     * @return string
     */
    public function getType(): string { return $this->get('type'); }
    public function hasType(): bool { return $this->has('type'); }
    /** RFC3339 timestamp. Format: date-time.
     * @return string
     */
    public function getUpdatedAt(): string { return $this->get('updated_at'); }
    public function hasUpdatedAt(): bool { return $this->has('updated_at'); }
    /** Hosted checkout URL that carries a one-time launch credential. Send the buyer here to pay. Present only for hosted sessions read with a merchant credential that can manage checkout sessions. Launch results include it for hosted sessions: create, payment-link resolve, and invoice and return-resolution checkout.
     * @return ?string
     */
    public function getUrl(): ?string { return $this->get('url'); }
    public function hasUrl(): bool { return $this->has('url'); }
    /** Persisted version of this resource's owned state. Expanded resources and external observations can change independently. Format: uint64. minimum: 1.
     * @return int
     */
    public function getVersion(): int { return $this->get('version'); }
    public function hasVersion(): bool { return $this->has('version'); }
    /** Checkout credential. Send it as Authorization: Bearer <checkout_auth_token>. Present on headless checkout launch and customer binding confirmation. Omitted on hosted checkout launch and when a saved-card confirmation keeps the current credential.
     * @return ?string
     */
    public function getCheckoutAuthToken(): ?string { return $this->get('checkout_auth_token'); }
    public function hasCheckoutAuthToken(): bool { return $this->has('checkout_auth_token'); }
    /** One-time identity token returned only when a successful code confirmation remembered the buyer. Store it on your backend or in an HttpOnly cookie. It never opens saved cards. minLength: 47. maxLength: 47. pattern: ^rbt_[A-Za-z0-9_-]{43}$.
     * @return ?string
     */
    public function getRememberedBuyerToken(): ?string { return $this->get('remembered_buyer_token'); }
    public function hasRememberedBuyerToken(): bool { return $this->has('remembered_buyer_token'); }
}

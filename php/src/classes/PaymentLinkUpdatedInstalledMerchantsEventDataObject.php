<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?CheckoutBuyerFields $buyer_fields
 * @property-read ?int $checkout_session_expires_in_seconds
 * @property-read int $completed_count
 * @property-read string $created_at
 * @property-read ?list<PaymentLinkCustomField> $custom_fields
 * @property-read ?CheckoutCustomTextConfig $custom_text
 * @property-read list<string> $delivery_method_ids
 * @property-read ?string $description
 * @property-read ?MoneyValue $donation_max_amount_money
 * @property-read ?MoneyValue $donation_min_amount_money
 * @property-read ?list<MoneyValue> $donation_suggested_amount_money_options
 * @property-read ?PaymentLinkEventConfig $event_config
 * @property-read ?string $external_reference_id
 * @property-read ?ImageAttachment $image
 * @property-read ?string $inactive_message
 * @property-read ?InventoryRoutingSource $inventory_routing_source
 * @property-read ?bool $is_sold_out
 * @property-read ?CheckoutLegalConfig $legal
 * @property-read list<\stdClass|PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemBundle|PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemCustomFixed|PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariable>|null $line_items
 * @property-read ?int $max_completions
 * @property-read string $merchant_id
 * @property-read ?array<array-key, string> $metadata
 * @property-read string $name
 * @property-read string $payment_link_id
 * @property-read ?string $payment_link_type
 * @property-read ?CheckoutPaymentConfig $payments
 * @property-read ?PlatformFeeRule $platform_fee_rule
 * @property-read ?CheckoutPromotionConfig $promotion_config
 * @property-read ?CheckoutRedirects $redirects
 * @property-read ?string $sales_end_at
 * @property-read ?string $sales_start_at
 * @property-read ?WebhookSnapshotPaymentLinkSalesSummary $sales_summary
 * @property-read string $status
 * @property-read ExpandedSubscriptionPlanSummary|null $subscription_plan
 * @property-read ?string $subscription_plan_id
 * @property-read ?CheckoutTaxConfig $tax
 * @property-read ?ThemeConfig $theme
 * @property-read ?CheckoutTipConfig $tip
 * @property-read int $total_quantity_sold
 * @property-read string $updated_at
 * @property-read string $url
 * @property-read int $version
 * Presence-aware response; omitted optional fields return null. */
final class PaymentLinkUpdatedInstalledMerchantsEventDataObject extends Model {
    /** @param array{'buyer_fields'?: mixed, 'checkout_session_expires_in_seconds'?: int, 'completed_count': int, 'created_at': string, 'custom_fields'?: list<mixed>, 'custom_text'?: mixed, 'delivery_method_ids': list<string>, 'description'?: string, 'donation_max_amount_money'?: mixed, 'donation_min_amount_money'?: mixed, 'donation_suggested_amount_money_options'?: list<mixed>, 'event_config'?: mixed, 'external_reference_id'?: string, 'image'?: mixed, 'inactive_message'?: string, 'inventory_routing_source'?: mixed, 'is_sold_out'?: bool, 'legal'?: mixed, 'line_items'?: list<mixed>, 'max_completions'?: int, 'merchant_id': string, 'metadata'?: mixed, 'name': string, 'payment_link_id': string, 'payment_link_type'?: string, 'payments'?: mixed, 'platform_fee_rule'?: mixed, 'promotion_config'?: mixed, 'redirects'?: mixed, 'sales_end_at'?: string, 'sales_start_at'?: string, 'sales_summary'?: mixed, 'status': string, 'subscription_plan'?: mixed, 'subscription_plan_id'?: string, 'tax'?: mixed, 'theme'?: mixed, 'tip'?: mixed, 'total_quantity_sold': int, 'updated_at': string, 'url': string, 'version': int, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PaymentLinkUpdatedInstalledMerchantsEventDataObject')); }
    /** What checkout asks the buyer for. Address and contact requirements use your checkout settings when omitted. Company name collection and marketing opt-in are off unless configured here.
     * @return ?CheckoutBuyerFields
     */
    public function getBuyerFields(): ?CheckoutBuyerFields { return $this->get('buyer_fields'); }
    public function hasBuyerFields(): bool { return $this->has('buyer_fields'); }
    /** Seconds each checkout session the link starts stays open, from 60 to 86,400. Omit it to use your checkout settings, or 24 hours. It doesn't end the link; use sales_end_at for that. Format: int64. minimum: 60. maximum: 86400.
     * @return ?int
     */
    public function getCheckoutSessionExpiresInSeconds(): ?int { return $this->get('checkout_session_expires_in_seconds'); }
    public function hasCheckoutSessionExpiresInSeconds(): bool { return $this->has('checkout_session_expires_in_seconds'); }
    /** Number of paid checkout sessions started from this link. Format: int32.
     * @return int
     */
    public function getCompletedCount(): int { return $this->get('completed_count'); }
    public function hasCompletedCount(): bool { return $this->has('completed_count'); }
    /** RFC3339 timestamp. Format: date-time.
     * @return string
     */
    public function getCreatedAt(): string { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** Questions buyers answer before paying. Answers are recorded on the order and checkout session in `custom_field_answers`. [] (Value): {@see PaymentLinkCustomField}. A custom field on a payment link that collects an answer from the buyer.
     * @return ?list<PaymentLinkCustomField>
     */
    public function getCustomFields(): ?array { return $this->get('custom_fields'); }
    public function hasCustomFields(): bool { return $this->has('custom_fields'); }
    /** Custom text for checkouts started from this link. Custom text shown in checkout: an order summary message and a shipping address label.
     * @return ?CheckoutCustomTextConfig
     */
    public function getCustomText(): ?CheckoutCustomTextConfig { return $this->get('custom_text'); }
    public function hasCustomText(): bool { return $this->has('custom_text'); }
    /** Delivery methods the link offers. Empty when the link has none, and then its checkouts offer settings.checkout.default_delivery_methods when the order has items to deliver. [] (Value): string.
     * @return list<string>
     */
    public function getDeliveryMethodIds(): array { return $this->get('delivery_method_ids'); }
    public function hasDeliveryMethodIds(): bool { return $this->has('delivery_method_ids'); }
    /** Text about what the link sells, returned to buyers when they open it.
     * @return ?string
     */
    public function getDescription(): ?string { return $this->get('description'); }
    public function hasDescription(): bool { return $this->has('description'); }
    /** Largest amount a buyer can give on a donation link. Must be greater than zero and greater than or equal to donation_min_amount_money. Omit on create for no maximum. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?MoneyValue
     */
    public function getDonationMaxAmountMoney(): ?MoneyValue { return $this->get('donation_max_amount_money'); }
    public function hasDonationMaxAmountMoney(): bool { return $this->has('donation_max_amount_money'); }
    /** Smallest amount a buyer can give on a donation link. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?MoneyValue
     */
    public function getDonationMinAmountMoney(): ?MoneyValue { return $this->get('donation_min_amount_money'); }
    public function hasDonationMinAmountMoney(): bool { return $this->has('donation_min_amount_money'); }
    /** Amounts a donation link offers as one-tap choices. Use the same currency for all suggested amounts and both bounds. [] (Value): {@see MoneyValue}. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?list<MoneyValue>
     */
    public function getDonationSuggestedAmountMoneyOptions(): ?array { return $this->get('donation_suggested_amount_money_options'); }
    public function hasDonationSuggestedAmountMoneyOptions(): bool { return $this->has('donation_suggested_amount_money_options'); }
    /** Event details for an `event` link: when and where it takes place and how many tickets it sells. Event settings on an event payment link, such as its date, venue, ticket limit, and ticket emails.
     * @return ?PaymentLinkEventConfig
     */
    public function getEventConfig(): ?PaymentLinkEventConfig { return $this->get('event_config'); }
    public function hasEventConfig(): bool { return $this->has('event_config'); }
    /** Caller-owned identifier for this resource in an external system. maxLength: 255.
     * @return ?string
     */
    public function getExternalReferenceId(): ?string { return $this->get('external_reference_id'); }
    public function hasExternalReferenceId(): bool { return $this->has('external_reference_id'); }
    /** Image shown to buyers with the link. An image attached to a resource, with its display properties and attachment metadata.
     * @return ?ImageAttachment
     */
    public function getImage(): ?ImageAttachment { return $this->get('image'); }
    public function hasImage(): bool { return $this->has('image'); }
    /** Message to show the buyer when the link is inactive.
     * @return ?string
     */
    public function getInactiveMessage(): ?string { return $this->get('inactive_message'); }
    public function hasInactiveMessage(): bool { return $this->has('inactive_message'); }
    /** The inventory location or routing policy that supplies stock for the link's catalog lines. Absent when using the implicit single-Location fallback, which is evaluated again on use. Where an order, payment link, or reservation routes inventory from: a fixed Location, an inventory allocation policy, or one policy revision.
     * @return ?InventoryRoutingSource
     */
    public function getInventoryRoutingSource(): ?InventoryRoutingSource { return $this->get('inventory_routing_source'); }
    public function hasInventoryRoutingSource(): bool { return $this->has('inventory_routing_source'); }
    /** True when event capacity is exhausted, every event tier is sold out, or a required catalog line cannot be bought at its minimum. A choice line is sold out when every offered variant is sold out. Evaluated independently of status and the sales window on reads and when Flint renders a webhook. Omitted when stock could not be read and on write responses.
     * @return ?bool
     */
    public function getIsSoldOut(): ?bool { return $this->get('is_sold_out'); }
    public function hasIsSoldOut(): bool { return $this->has('is_sold_out'); }
    /** The terms and policy links checkouts started from this link show the buyer. Legal settings for a checkout: whether buyers must accept terms, and links to the terms, refund policy, shipping policy, and contract.
     * @return ?CheckoutLegalConfig
     */
    public function getLegal(): ?CheckoutLegalConfig { return $this->get('legal'); }
    public function hasLegal(): bool { return $this->has('legal'); }
    /** What the link sells. [] (Value): {@see PaymentLinkLineItem}. A line item on a payment link.
     * @return list<\stdClass|PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemBundle|PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemCustomFixed|PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariable>|null
     */
    public function getLineItems(): ?array { return $this->get('line_items'); }
    public function hasLineItems(): bool { return $this->has('line_items'); }
    /** Most payments the link accepts, counted by `completed_count`. Absent means no limit. Once the limit is reached, resolving the link fails with a request error. It can't be set below `completed_count`. Format: int32.
     * @return ?int
     */
    public function getMaxCompletions(): ?int { return $this->get('max_completions'); }
    public function hasMaxCompletions(): bool { return $this->has('max_completions'); }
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
    /** Name of the payment link.
     * @return string
     */
    public function getName(): string { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** Unique identifier for this payment link, prefixed `pl_`.
     * @return string
     */
    public function getPaymentLinkId(): string { return $this->get('payment_link_id'); }
    public function hasPaymentLinkId(): bool { return $this->has('payment_link_id'); }
    /** What kind of link this is. Value enum: "standard", "donation", "event".
     * @return ?string
     */
    public function getPaymentLinkType(): ?string { return $this->get('payment_link_type'); }
    public function hasPaymentLinkType(): bool { return $this->has('payment_link_type'); }
    /** Payment options for checkouts started from this link. Payment settings for a checkout: the enabled payment options and a note shown with payment.
     * @return ?CheckoutPaymentConfig
     */
    public function getPayments(): ?CheckoutPaymentConfig { return $this->get('payments'); }
    public function hasPayments(): bool { return $this->has('payments'); }
    /** The platform fee rule copied to checkouts started from this link. The rule that sets the platform fee for each payment.
     * @return ?PlatformFeeRule
     */
    public function getPlatformFeeRule(): ?PlatformFeeRule { return $this->get('platform_fee_rule'); }
    public function hasPlatformFeeRule(): bool { return $this->has('platform_fee_rule'); }
    /** Whether automatic promotions apply to checkouts started from this link and whether buyers can enter promotion codes. Promotion settings for a checkout: whether automatic promotions apply and whether the buyer can apply promotion codes.
     * @return ?CheckoutPromotionConfig
     */
    public function getPromotionConfig(): ?CheckoutPromotionConfig { return $this->get('promotion_config'); }
    public function hasPromotionConfig(): bool { return $this->has('promotion_config'); }
    /** Where checkout sessions started from this payment link send the buyer after payment, cancellation, or expiration. Where hosted checkout sends the buyer. Not allowed when surface is headless; use payment_return_url.
     * @return ?CheckoutRedirects
     */
    public function getRedirects(): ?CheckoutRedirects { return $this->get('redirects'); }
    public function hasRedirects(): bool { return $this->has('redirects'); }
    /** RFC3339 timestamp after which the link stops starting checkouts and resolve fails with `ACTION_NOT_ALLOWED` and reason `not_offered`. Unset means sales do not end on their own, except that an event link without sales_end_at stops selling at event_config.event_at. A checkout opened before the end can still start payment for up to 15 minutes after it. Format: date-time.
     * @return ?string
     */
    public function getSalesEndAt(): ?string { return $this->get('sales_end_at'); }
    public function hasSalesEndAt(): bool { return $this->has('sales_end_at'); }
    /** RFC3339 timestamp when buyers can first start a checkout from this link. Stored to nanosecond precision. Before it, resolve fails with ACTION_NOT_ALLOWED and reason sales_not_started. Must be earlier than the link’s sales end, including the event start when no explicit end is set. Format: date-time.
     * @return ?string
     */
    public function getSalesStartAt(): ?string { return $this->get('sales_start_at'); }
    public function hasSalesStartAt(): bool { return $this->has('sales_start_at'); }
    /** Present only with expand=sales_summary on GET /v1/payment-links or GET /v1/payment-links/{payment_link_id}. Available to merchant callers, including dashboard sessions and API keys with checkouts.payment_links.read. Uses the same paid-order definition as the merchant sales summary. Paid-order sales totals for a payment link, computed on request. Paid means the order's collection has completed. Fully and partially refunded orders still count, and paid_totals reports the amount collected before refunds. Each order counts once even if it has multiple checkout sessions.
     * @return ?WebhookSnapshotPaymentLinkSalesSummary
     */
    public function getSalesSummary(): ?WebhookSnapshotPaymentLinkSalesSummary { return $this->get('sales_summary'); }
    public function hasSalesSummary(): bool { return $this->has('sales_summary'); }
    /** Whether the link can start new checkouts. Value enum: "active", "inactive".
     * @return string
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** Present only when `expand` includes `subscription_plan`; `null` when expanded and there is no related subscription plan. anyOf[1] (Value): {@see ExpandedSubscriptionPlanSummary}. A subscription plan's summary fields, including name, billing interval, currency, and status, returned when the plan is expanded. anyOf[2] (Value): null.
     * @return ExpandedSubscriptionPlanSummary|null
     */
    public function getSubscriptionPlan(): ExpandedSubscriptionPlanSummary|null { return $this->get('subscription_plan'); }
    public function hasSubscriptionPlan(): bool { return $this->has('subscription_plan'); }
    /** ID of the subscription plan the link sells. Absent for a link that doesn't sell a subscription.
     * @return ?string
     */
    public function getSubscriptionPlanId(): ?string { return $this->get('subscription_plan_id'); }
    public function hasSubscriptionPlanId(): bool { return $this->has('subscription_plan_id'); }
    /** Tax settings for checkouts started from this link. Whether tax is collected for a checkout session or payment link.
     * @return ?CheckoutTaxConfig
     */
    public function getTax(): ?CheckoutTaxConfig { return $this->get('tax'); }
    public function hasTax(): bool { return $this->has('tax'); }
    /** The title and colors for checkouts started from this link, over your branding settings. Colors and title applied to a payment link's checkout page.
     * @return ?ThemeConfig
     */
    public function getTheme(): ?ThemeConfig { return $this->get('theme'); }
    public function hasTheme(): bool { return $this->has('theme'); }
    /** Tip options for checkouts started from this link. Tip settings for a checkout: whether tips are enabled, the percent or fixed amount options, the default tip, and custom tips.
     * @return ?CheckoutTipConfig
     */
    public function getTip(): ?CheckoutTipConfig { return $this->get('tip'); }
    public function hasTip(): bool { return $this->has('tip'); }
    /** Whole-number quantity; fractional quantities are not supported. Format: int32.
     * @return int
     */
    public function getTotalQuantitySold(): int { return $this->get('total_quantity_sold'); }
    public function hasTotalQuantitySold(): bool { return $this->has('total_quantity_sold'); }
    /** RFC3339 timestamp. Format: date-time.
     * @return string
     */
    public function getUpdatedAt(): string { return $this->get('updated_at'); }
    public function hasUpdatedAt(): bool { return $this->has('updated_at'); }
    /** URL buyers open to use the link.
     * @return string
     */
    public function getUrl(): string { return $this->get('url'); }
    public function hasUrl(): bool { return $this->has('url'); }
    /** Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write. Format: int64.
     * @return int
     */
    public function getVersion(): int { return $this->get('version'); }
    public function hasVersion(): bool { return $this->has('version'); }
}

<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|\DateTimeInterface $checkout_start_due_at
 * @property-read CheckoutThemeInput|array<array-key, mixed>|\stdClass $checkout_theme
 * @property-read bool $is_before_sales_start
 * @property-read bool $is_past_sales_end
 * @property-read bool $is_sold_out
 * @property-read ImageInput|array<array-key, mixed>|\stdClass $merchant_icon
 * @property-read ImageInput|array<array-key, mixed>|\stdClass $merchant_logo
 * @property-read string $merchant_name
 * @property-read CheckoutMerchantSupportInput|array<array-key, mixed>|\stdClass $merchant_support
 * @property-read PublicPaymentLinkInput|array<array-key, mixed>|\stdClass $payment_link
 * @property-read int $remaining_quantity
 * @property-read string $resolution_context
 * @property-read string|\DateTimeInterface $resolution_context_expires_at
 * @property-read list<PublicResolvedLineItemInfoInput|array<array-key, mixed>|\stdClass> $resolved_line_items
 * @property-read string|\DateTimeInterface $sale_prices_expires_at
 * @property-read string|\DateTimeInterface $sale_prices_refresh_at
 * @property-read bool $show_flint_mark
 * @property-read PaymentLinkSubscriptionPreviewInput|array<array-key, mixed>|\stdClass $subscription_preview
 * Presence-aware input; omitted fields throw when accessed. */
final class PublicPaymentLinkResultInput extends Model {
    /** @param array{'checkout_start_due_at': string|\DateTimeInterface, 'checkout_theme'?: CheckoutThemeInput|array<array-key, mixed>|\stdClass, 'is_before_sales_start'?: bool, 'is_past_sales_end': bool, 'is_sold_out': bool, 'merchant_icon'?: ImageInput|array<array-key, mixed>|\stdClass, 'merchant_logo'?: ImageInput|array<array-key, mixed>|\stdClass, 'merchant_name'?: string, 'merchant_support'?: CheckoutMerchantSupportInput|array<array-key, mixed>|\stdClass, 'payment_link': PublicPaymentLinkInput|array<array-key, mixed>|\stdClass, 'remaining_quantity'?: int, 'resolution_context': string, 'resolution_context_expires_at': string|\DateTimeInterface, 'resolved_line_items'?: list<PublicResolvedLineItemInfoInput|array<array-key, mixed>|\stdClass>, 'sale_prices_expires_at'?: string|\DateTimeInterface, 'sale_prices_refresh_at'?: string|\DateTimeInterface, 'show_flint_mark': bool, 'subscription_preview'?: PaymentLinkSubscriptionPreviewInput|array<array-key, mixed>|\stdClass, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PublicPaymentLinkResultInput')); }
    /** Start a new checkout before this instant. At or after it, read the public payment link again for a new resolution_context; its credential expiry is resolution_context_expires_at. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When checkout_start_due_at is omitted; use hasCheckoutStartDueAt() or valueOrDefault().
     */
    public function getCheckoutStartDueAt(): string|\DateTimeInterface { return $this->get('checkout_start_due_at'); }
    public function hasCheckoutStartDueAt(): bool { return $this->has('checkout_start_due_at'); }
    /** The theme a checkout opened from this link uses: your checkout branding settings, with the link's own `theme` over them. Use it to style a page that leads to the checkout. `payment_link.theme` is the link's own theme alone. Omitted when neither sets a value. It includes the branding settings' `background_color`, `text_color`, `font_family`, and `corner_radius`. Colors, corner radius, font family, and title that style a checkout, taken from the session or link theme or the merchant's branding settings.
     * @return CheckoutThemeInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When checkout_theme is omitted; use hasCheckoutTheme() or valueOrDefault().
     */
    public function getCheckoutTheme(): mixed { return $this->get('checkout_theme'); }
    public function hasCheckoutTheme(): bool { return $this->has('checkout_theme'); }
    /** True before the payment link’s scheduled sales start. Omitted otherwise.
     * @return bool
     * @throws SdkError When is_before_sales_start is omitted; use hasIsBeforeSalesStart() or valueOrDefault().
     */
    public function getIsBeforeSalesStart(): bool { return $this->get('is_before_sales_start'); }
    public function hasIsBeforeSalesStart(): bool { return $this->has('is_before_sales_start'); }
    /** True when the link's sales end has passed: payment_link.sales_end_at, or event_config.event_at for an event link without sales_end_at. Resolve then fails with `ACTION_NOT_ALLOWED` and reason `not_offered`.
     * @return bool
     * @throws SdkError When is_past_sales_end is omitted; use hasIsPastSalesEnd() or valueOrDefault().
     */
    public function getIsPastSalesEnd(): bool { return $this->get('is_past_sales_end'); }
    public function hasIsPastSalesEnd(): bool { return $this->has('is_past_sales_end'); }
    /** True for an event when its overall capacity is exhausted or every tier is sold out. For other active links, true when any catalog line cannot be bought at its minimum quantity. Flint checks tracked inventory from the effective routing source and available keys from the license key pool. A choice line counts only when every offered variant is sold out. This read holds no stock.
     * @return bool
     * @throws SdkError When is_sold_out is omitted; use hasIsSoldOut() or valueOrDefault().
     */
    public function getIsSoldOut(): bool { return $this->get('is_sold_out'); }
    public function hasIsSoldOut(): bool { return $this->has('is_sold_out'); }
    /** The merchant's icon. An image with its URL, size, and alt text.
     * @return ImageInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When merchant_icon is omitted; use hasMerchantIcon() or valueOrDefault().
     */
    public function getMerchantIcon(): mixed { return $this->get('merchant_icon'); }
    public function hasMerchantIcon(): bool { return $this->has('merchant_icon'); }
    /** The merchant's logo. An image with its URL, size, and alt text.
     * @return ImageInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When merchant_logo is omitted; use hasMerchantLogo() or valueOrDefault().
     */
    public function getMerchantLogo(): mixed { return $this->get('merchant_logo'); }
    public function hasMerchantLogo(): bool { return $this->has('merchant_logo'); }
    /** The merchant's name.
     * @return string
     * @throws SdkError When merchant_name is omitted; use hasMerchantName() or valueOrDefault().
     */
    public function getMerchantName(): string { return $this->get('merchant_name'); }
    public function hasMerchantName(): bool { return $this->has('merchant_name'); }
    /** How the buyer can reach the merchant for help: the support email, phone, and URL the merchant set. Omitted when the merchant set none. The merchant's support contact. Each field is omitted when the merchant has not set it.
     * @return CheckoutMerchantSupportInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When merchant_support is omitted; use hasMerchantSupport() or valueOrDefault().
     */
    public function getMerchantSupport(): mixed { return $this->get('merchant_support'); }
    public function hasMerchantSupport(): bool { return $this->has('merchant_support'); }
    /** The payment link that was resolved. The buyer-facing view of a payment link, with its line items, custom fields, legal and payment settings, and status.
     * @return PublicPaymentLinkInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When payment_link is omitted; use hasPaymentLink() or valueOrDefault().
     */
    public function getPaymentLink(): mixed { return $this->get('payment_link'); }
    public function hasPaymentLink(): bool { return $this->has('payment_link'); }
    /** Event links with a ticket limit: tickets left after tickets sold and tickets held by payments in progress. Absent when the event has no ticket limit. Whole-number quantity; fractional quantities are not supported. Format: int32.
     * @return int
     * @throws SdkError When remaining_quantity is omitted; use hasRemainingQuantity() or valueOrDefault().
     */
    public function getRemainingQuantity(): int { return $this->get('remaining_quantity'); }
    public function hasRemainingQuantity(): bool { return $this->has('remaining_quantity'); }
    /** Private resolution context for this payment link. Send it unchanged to resolve the same link before checkout_start_due_at. The credential expires at resolution_context_expires_at. Keep the context private and do not cache this response; it is returned with Cache-Control: private, no-store.
     * @return string
     * @throws SdkError When resolution_context is omitted; use hasResolutionContext() or valueOrDefault().
     */
    public function getResolutionContext(): string { return $this->get('resolution_context'); }
    public function hasResolutionContext(): bool { return $this->has('resolution_context'); }
    /** RFC3339 timestamp when the resolution_context credential expires. The earlier checkout_start_due_at governs starting new checkouts; committed replay remains available until this expiry. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When resolution_context_expires_at is omitted; use hasResolutionContextExpiresAt() or valueOrDefault().
     */
    public function getResolutionContextExpiresAt(): string|\DateTimeInterface { return $this->get('resolution_context_expires_at'); }
    public function hasResolutionContextExpiresAt(): bool { return $this->has('resolution_context_expires_at'); }
    /** The link's line items with their current catalog values. [] (Value): {@see PublicResolvedLineItemInfoInput}. Current catalog details for a payment link line item, such as its name, price, image, available modifiers, and bundle components.
     * @return list<PublicResolvedLineItemInfoInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When resolved_line_items is omitted; use hasResolvedLineItems() or valueOrDefault().
     */
    public function getResolvedLineItems(): array { return $this->get('resolved_line_items'); }
    public function hasResolvedLineItems(): bool { return $this->has('resolved_line_items'); }
    /** When to reread this page for the next scheduled automatic line promotion start or end. Omitted when no change is scheduled. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When sale_prices_expires_at is omitted; use hasSalePricesExpiresAt() or valueOrDefault().
     */
    public function getSalePricesExpiresAt(): string|\DateTimeInterface { return $this->get('sale_prices_expires_at'); }
    public function hasSalePricesExpiresAt(): bool { return $this->has('sale_prices_expires_at'); }
    /** When to reread this page for the next scheduled automatic line promotion start or end. Omitted when no change is scheduled. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When sale_prices_refresh_at is omitted; use hasSalePricesRefreshAt() or valueOrDefault().
     */
    public function getSalePricesRefreshAt(): string|\DateTimeInterface { return $this->get('sale_prices_refresh_at'); }
    public function hasSalePricesRefreshAt(): bool { return $this->has('sale_prices_refresh_at'); }
    /** Whether Flint's hosted pages show the Powered by Flint mark for this merchant. `false` when the merchant's agreement with Flint removes it.
     * @return bool
     * @throws SdkError When show_flint_mark is omitted; use hasShowFlintMark() or valueOrDefault().
     */
    public function getShowFlintMark(): bool { return $this->get('show_flint_mark'); }
    public function hasShowFlintMark(): bool { return $this->has('show_flint_mark'); }
    /** Present for active plan-backed payment links when authoritative subscription terms are available. Subscription terms shown before an active plan-backed payment link creates a checkout session.
     * @return PaymentLinkSubscriptionPreviewInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When subscription_preview is omitted; use hasSubscriptionPreview() or valueOrDefault().
     */
    public function getSubscriptionPreview(): mixed { return $this->get('subscription_preview'); }
    public function hasSubscriptionPreview(): bool { return $this->has('subscription_preview'); }
}

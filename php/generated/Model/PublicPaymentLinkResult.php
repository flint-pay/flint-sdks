<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $checkout_start_due_at Start a new checkout before this instant. At or after it, read the public payment link again for a new resolution_context; its credential expiry is resolution_context_expires_at.
 * @property-read \Flint\Model\CheckoutTheme|null $checkout_theme The theme a new checkout opened from this link uses. It combines your current branding settings with the link's own theme. Use it to style a page that leads to checkout. `payment_link.theme` holds the link's own overrides. A logo choice can be the only field in `checkout_theme`. The default header style alone leaves it omitted.
 * @property-read bool $is_past_sales_end True when the link's sales end has passed: payment_link.sales_end_at, or event_config.event_at for an event link without sales_end_at. Resolve then fails with `ACTION_NOT_ALLOWED` and reason `not_offered`.
 * @property-read bool $is_sold_out True for an event when its overall capacity is exhausted or every tier is sold out. For other active links, true when any catalog line cannot be bought at its minimum quantity. Flint checks tracked inventory from the effective routing source and available keys from the license key pool. A choice line counts only when every offered variant is sold out. This read holds no stock.
 * @property-read \Flint\Model\Image|null $merchant_icon The merchant's icon.
 * @property-read \Flint\Model\Image|null $merchant_logo The merchant's logo.
 * @property-read string|null $merchant_name The merchant's name.
 * @property-read \Flint\Model\CheckoutMerchantSupport|null $merchant_support How the buyer can reach the merchant for help: the support email, phone, and URL the merchant set. Omitted when the merchant set none.
 * @property-read \Flint\Model\PublicPaymentLink $payment_link The payment link that was resolved.
 * @property-read int|null $remaining_quantity Event links with a ticket limit: tickets left after tickets sold and tickets held by payments in progress. Absent when the event has no ticket limit. Whole-number quantity; fractional quantities are not supported.
 * @property-read string $resolution_context Private resolution context for this payment link. Send it unchanged to resolve the same link before checkout_start_due_at. The credential expires at resolution_context_expires_at. Keep the context private and do not cache this response; it is returned with Cache-Control: private, no-store.
 * @property-read string $resolution_context_expires_at RFC3339 timestamp when the resolution_context credential expires. The earlier checkout_start_due_at governs starting new checkouts; committed replay remains available until this expiry.
 * @property-read list<\Flint\Model\PublicResolvedLineItemInfo>|null $resolved_line_items The link's line items with their current catalog values.
 * @property-read string|null $sale_prices_expires_at When the sale prices in this response expire, at the next scheduled automatic line promotion start or end. Read the page again at that time. Omitted when no change is scheduled.
 * @property-read bool $show_flint_mark Whether Flint's hosted pages show the Powered by Flint mark for this merchant. `false` when the merchant's agreement with Flint removes it.
 * @property-read \Flint\Model\PaymentLinkSubscriptionPreview|null $subscription_preview Present for active plan-backed payment links when authoritative subscription terms are available.
 */
class PublicPaymentLinkResult extends \Flint\FlintObject
{
    protected const FIELDS = ['checkout_start_due_at', 'checkout_theme', 'is_past_sales_end', 'is_sold_out', 'merchant_icon', 'merchant_logo', 'merchant_name', 'merchant_support', 'payment_link', 'remaining_quantity', 'resolution_context', 'resolution_context_expires_at', 'resolved_line_items', 'sale_prices_expires_at', 'show_flint_mark', 'subscription_preview'];
    protected const TYPES = [
        'checkout_theme' => \Flint\Model\CheckoutTheme::class,
        'merchant_icon' => \Flint\Model\Image::class,
        'merchant_logo' => \Flint\Model\Image::class,
        'merchant_support' => \Flint\Model\CheckoutMerchantSupport::class,
        'payment_link' => \Flint\Model\PublicPaymentLink::class,
        'resolved_line_items' => [\Flint\Model\PublicResolvedLineItemInfo::class],
        'subscription_preview' => \Flint\Model\PaymentLinkSubscriptionPreview::class,
    ] + parent::TYPES;
}

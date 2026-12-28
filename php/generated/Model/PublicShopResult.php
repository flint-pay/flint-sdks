<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\PublicShopCategory> $categories Active categories of the returned listings, sorted by name.
 * @property-read string $checkout_start_due_at Deadline for starting checkout.
 * @property-read \Flint\Model\CheckoutTheme|null $checkout_theme The shop's theme from current merchant branding settings, including when the shop is closed. A logo choice can be the only field in the theme. The default header style alone leaves the theme omitted.
 * @property-read \Flint\Model\CheckoutLegalConfig|null $legal Checkout policy links and terms acceptance settings.
 * @property-read list<\Flint\Model\PublicShopListingSummary> $listings Sellable listings in display order.
 * @property-read \Flint\Model\Image|null $merchant_icon Merchant icon.
 * @property-read \Flint\Model\Image|null $merchant_logo Merchant logo.
 * @property-read string|null $merchant_name Merchant display name.
 * @property-read \Flint\Model\CheckoutMerchantSupport|null $merchant_support Merchant support contact information.
 * @property-read string $resolution_context Private context for starting checkout from this shop.
 * @property-read string $resolution_context_expires_at Resolution context expiry.
 * @property-read string|null $sale_prices_expires_at When the sale prices in this response expire, at the next scheduled automatic line promotion start or end. Read the page again at that time. Omitted when no change is scheduled.
 * @property-read \Flint\Model\PublicShop $shop Shop details.
 * @property-read bool $show_flint_mark Whether the hosted shop shows the Flint mark.
 */
class PublicShopResult extends \Flint\FlintObject
{
    protected const FIELDS = ['categories', 'checkout_start_due_at', 'checkout_theme', 'legal', 'listings', 'merchant_icon', 'merchant_logo', 'merchant_name', 'merchant_support', 'resolution_context', 'resolution_context_expires_at', 'sale_prices_expires_at', 'shop', 'show_flint_mark'];
    protected const TYPES = [
        'categories' => [\Flint\Model\PublicShopCategory::class],
        'checkout_theme' => \Flint\Model\CheckoutTheme::class,
        'legal' => \Flint\Model\CheckoutLegalConfig::class,
        'listings' => [\Flint\Model\PublicShopListingSummary::class],
        'merchant_icon' => \Flint\Model\Image::class,
        'merchant_logo' => \Flint\Model\Image::class,
        'merchant_support' => \Flint\Model\CheckoutMerchantSupport::class,
        'shop' => \Flint\Model\PublicShop::class,
    ] + parent::TYPES;
}

<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\CheckoutBuyerFields|null $buyer_fields Buyer information requested at checkout. Omitted when the shop has no override.
 * @property-read int|null $checkout_session_expires_in_seconds Checkout lifetime in seconds. Null when checkout settings apply.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string|null $currency Listing currency. Null when the shop is empty. Uses ISO 4217 currency codes.
 * @property-read \Flint\Model\CheckoutCustomTextConfig|null $custom_text Merchant text shown in checkout. Omitted when the shop has no override.
 * @property-read list<string> $delivery_method_ids An empty array follows checkout settings.
 * @property-read string|null $description Shop description. Null when unset.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system. Null when unset.
 * @property-read string|null $handle The current live shop handle. Null when the shop uses its ID in the address.
 * @property-read \Flint\Model\ImageAttachment|null $image Cover image. Null when unset.
 * @property-read string|null $inactive_message Inactive message. Null when unset.
 * @property-read \Flint\Model\InventoryRoutingSource|null $inventory_routing_source The shop's explicit source for tracked stock. Null when the shop has no explicit source. Flint then uses the inventory default or the active Location that has had inventory allocation enabled the longest.
 * @property-read \Flint\Model\CheckoutLegalConfig|null $legal Legal policies shown to buyers. Omitted when the shop has no override.
 * @property-read int $listing_count The number of listings on the shop, including unavailable entries.
 * @property-read string $merchant_id ID of the merchant this resource belongs to.
 * @property-read array<string, string> $metadata Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 * @property-read string $name The title buyers see on the shop.
 * @property-read \Flint\Model\CheckoutPaymentConfig|null $payments Payment options for the shop. Omitted when the shop has no override.
 * @property-read \Flint\Model\CheckoutPromotionConfig|null $promotion_config Promotion settings for shop checkouts. Omitted when the shop has no override.
 * @property-read \Flint\Model\CheckoutRedirects $redirects Redirects configured for checkouts started from the shop.
 * @property-read string $shop_id Shop ID.
 * @property-read 'active'|'inactive'|'archived'|string $status Availability or retirement status.
 * @property-read \Flint\Model\CheckoutTaxConfig|null $tax Tax settings for shop checkouts. Omitted when the shop has no override.
 * @property-read \Flint\Model\CheckoutTipConfig|null $tip Tipping options for the shop. Omitted when the shop has no override.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read string $url The hosted address at /shop/{handle} or /shop/{shop_id}. Live shops use the merchant's healthy custom checkout hostname when available.
 * @property-read int $version Persisted version of this resource's owned state. Expanded resources and external observations can change independently.
 */
class Shop extends \Flint\FlintObject
{
    protected const FIELDS = ['buyer_fields', 'checkout_session_expires_in_seconds', 'created_at', 'currency', 'custom_text', 'delivery_method_ids', 'description', 'external_reference_id', 'handle', 'image', 'inactive_message', 'inventory_routing_source', 'legal', 'listing_count', 'merchant_id', 'metadata', 'name', 'payments', 'promotion_config', 'redirects', 'shop_id', 'status', 'tax', 'tip', 'updated_at', 'url', 'version'];
    protected const TYPES = [
        'buyer_fields' => \Flint\Model\CheckoutBuyerFields::class,
        'custom_text' => \Flint\Model\CheckoutCustomTextConfig::class,
        'image' => \Flint\Model\ImageAttachment::class,
        'inventory_routing_source' => \Flint\Model\InventoryRoutingSource::class,
        'legal' => \Flint\Model\CheckoutLegalConfig::class,
        'metadata' => ['*' => null],
        'payments' => \Flint\Model\CheckoutPaymentConfig::class,
        'promotion_config' => \Flint\Model\CheckoutPromotionConfig::class,
        'redirects' => \Flint\Model\CheckoutRedirects::class,
        'tax' => \Flint\Model\CheckoutTaxConfig::class,
        'tip' => \Flint\Model\CheckoutTipConfig::class,
    ] + parent::TYPES;
}

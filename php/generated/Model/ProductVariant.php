<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $barcode Barcode assigned to this sellable item.
 * @property-read \Flint\Model\Money|null $compare_at_price_money Reference unit price for sale display, in the same currency and strictly greater than unit_price_money. Null when no compare-at price is set. Does not affect charges or quantity price breaks.
 * @property-read string|null $created_at When this resource was created, as an RFC3339 timestamp.
 * @property-read 'delivery_profile_missing'|'delivery_profile_inactive'|string|null $delivery_configuration_reason Reason the variant's delivery configuration needs attention.
 * @property-read 'configured'|'action_required'|'not_applicable'|string $delivery_configuration_status Whether the variant's delivery configuration is ready, needs attention, or does not apply.
 * @property-read string|null $delivery_profile_id Identifier of the assigned delivery profile. Digital and service variants opt in to manual delivery with a required manual profile whose allowed_types is exactly [digital] or [service], matching the product type. Without a profile, delivery does not apply.
 * @property-read string|null $digital_delivery_url Link buyers receive once their order is paid, for example to a file on Google Drive, Dropbox, or your own site. Flint shows it on the hosted confirmation page, in the receipt email, and on the buyer’s order page. Flint does not host or check the file. Flint copies the link when it creates each order line. Changes affect new lines only. Null when no link is set.
 * @property-read list<\Flint\Model\ImageAttachment> $effective_images Images shown for the variant: its own gallery when nonempty, otherwise the product's gallery.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read \Flint\Model\GiftCardProductConfiguration|null $gift_card_configuration Gift card issuance terms. face_value_money is the reference denomination; unit_price_money is its price. Custom amounts use that price-to-value ratio, rounded to the nearest cent with ties up.
 * @property-read list<\Flint\Model\ImageAttachment> $images The variant's own images in display order. An empty gallery inherits the product's images.
 * @property-read \Flint\Model\InventoryAvailability|null $inventory_availability Whether one order line can buy this variant now. Imported license keys draw from the pool's available keys. Generated keys have no stock limit of their own. For tracked inventory, Flint uses `settings.inventory.default_routing_source` when set or the active Location in the current environment that has had inventory allocation enabled the longest. Returned by `GET /v1/products/{product_id}/variants/{variant_id}`, `GET /v1/products/{product_id}/variants`, and variants included by `expand=variants` on product reads. Write responses and webhooks omit it. The check holds no stock, so pay can still find the stock gone. Variants that share an inventory item or pool are each evaluated alone. Check `is_available_for_sale` for the variant's sale status. Availability has no effect on `version`.
 * @property-read string|null $inventory_item_id The inventory item this variant consumes. Present exactly when inventory_tracking is tracked. Several variants may share one inventory item.
 * @property-read 'not_tracked'|'tracked'|string $inventory_tracking Whether sales of this variant consume an inventory item.
 * @property-read bool $is_available_for_sale Whether the variant and its product are both active. Stock isn't considered; `inventory_availability` reports it on reads.
 * @property-read bool $is_inheriting_product_images Whether effective_images comes from the product's gallery because this variant's gallery is empty.
 * @property-read \Flint\Model\GeneratedLicenseKeyConfiguration|\Flint\Model\PoolLicenseKeyConfiguration|null $license_key_configuration License key terms. Null when the variant has no license key setting. Replaced as a whole. Send every field you want to keep. Supported on physical, digital, and service products. Payment triggers issuance for one-time orders, independent of delivery. Subscription plans accept generated keys. A pool variant can also track an inventory item. Both sources must have stock for checkout. Send null to clear the setting. Omission preserves it on update.
 * @property-read 'general'|'physical_goods'|'digital_goods'|'software'|'saas'|'services'|'professional_services'|'food'|'prepared_food'|'clothing'|'medical_goods'|'admission'|string|null $line_item_tax_category Stored Flint line-item tax category. New digital-product variants default to digital_goods when omitted. The stored value remains editable. Unset uses the merchant default.
 * @property-read string|null $merchant_id Identifier of the merchant that owns this resource.
 * @property-read array<string, string>|null $metadata Caller-owned metadata stored on this resource.
 * @property-read \Flint\Model\ModifierSet|null $modifier_set Attached modifier set, included when expand=modifier_set is requested. Requires commerce.catalog.read in addition to the resource's read scope. Present only when `expand` includes `modifier_set`; `null` when expanded and there is no related modifier set. Also included when `expand` includes `variants.modifier_set`.
 * @property-read string|null $modifier_set_id ID of the modifier set attached to the variant. `null` when no modifier set is attached.
 * @property-read string|null $name Variant name that distinguishes it from the product's other variants.
 * @property-read int $position Display order among the product's variants, starting at zero.
 * @property-read string $product_id Identifier of the product this variant belongs to.
 * @property-read list<\Flint\Model\QuantityPriceBreak> $quantity_price_breaks Net unit prices in ascending minimum_quantity order. The largest minimum not above the line quantity applies; otherwise the base unit price applies. Empty when no breaks are configured. Gift card variants have no breaks.
 * @property-read string|null $release_date Calendar release date in YYYY-MM-DD format. Null when no release date is set. Lines created while this date is after today in the merchant timezone are pre-orders. Existing order lines keep their release date.
 * @property-read list<\Flint\Model\SelectedProductOption> $selected_options Always present. Empty collections are returned as [].
 * @property-read string|null $sku Stock keeping unit assigned to this sellable item.
 * @property-read 'active'|'inactive'|'archived'|string $status Variant lifecycle status. Archived variants remain readable and cannot be edited.
 * @property-read bool|null $taxable Whether this item is subject to tax.
 * @property-read \Flint\Model\Dimensions|null $unit_dimensions Per-unit measurement. Omitted when unknown.
 * @property-read \Flint\Model\Money $unit_price_money Base unit price before quantity price breaks, in the currency's smallest unit.
 * @property-read \Flint\Model\Weight|null $unit_weight Per-unit measurement. Omitted when unknown.
 * @property-read string|null $updated_at When this resource last changed, as an RFC3339 timestamp.
 * @property-read string $variant_id Stable identifier of the product variant.
 * @property-read int $version Current resource version. Send it as expected_version to reject a write if the resource has changed.
 */
class ProductVariant extends \Flint\FlintObject
{
    protected const FIELDS = ['barcode', 'compare_at_price_money', 'created_at', 'delivery_configuration_reason', 'delivery_configuration_status', 'delivery_profile_id', 'digital_delivery_url', 'effective_images', 'external_reference_id', 'gift_card_configuration', 'images', 'inventory_availability', 'inventory_item_id', 'inventory_tracking', 'is_available_for_sale', 'is_inheriting_product_images', 'license_key_configuration', 'line_item_tax_category', 'merchant_id', 'metadata', 'modifier_set', 'modifier_set_id', 'name', 'position', 'product_id', 'quantity_price_breaks', 'release_date', 'selected_options', 'sku', 'status', 'taxable', 'unit_dimensions', 'unit_price_money', 'unit_weight', 'updated_at', 'variant_id', 'version'];
    protected const TYPES = [
        'compare_at_price_money' => \Flint\Model\Money::class,
        'effective_images' => [\Flint\Model\ImageAttachment::class],
        'gift_card_configuration' => \Flint\Model\GiftCardProductConfiguration::class,
        'images' => [\Flint\Model\ImageAttachment::class],
        'inventory_availability' => \Flint\Model\InventoryAvailability::class,
        'license_key_configuration' => ['source' => ['generated' => \Flint\Model\GeneratedLicenseKeyConfiguration::class, 'pool' => \Flint\Model\PoolLicenseKeyConfiguration::class]],
        'metadata' => ['*' => null],
        'modifier_set' => \Flint\Model\ModifierSet::class,
        'quantity_price_breaks' => [\Flint\Model\QuantityPriceBreak::class],
        'selected_options' => [\Flint\Model\SelectedProductOption::class],
        'unit_dimensions' => \Flint\Model\Dimensions::class,
        'unit_price_money' => \Flint\Model\Money::class,
        'unit_weight' => \Flint\Model\Weight::class,
    ] + parent::TYPES;
}

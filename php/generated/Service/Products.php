<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   product_type?: list<'physical'|'service'|'fee'|'digital'|'gift_card'>, // Filter by product type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   status?: list<'active'|'inactive'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   category_handle?: string, // Filter by category handle.
 *   external_reference_id?: string, // Exact match on the product's own `external_reference_id`. To find a product by a variant's reference, use `variant_external_reference_id`.
 *   sku?: string, // Full-value match on ProductVariant.sku, ignoring surrounding whitespace, case, and accents. All exact variant filters must match the same non-archived variant, including inactive variants. matched_variant is the first matching variant by position, then variant_id; exact predicates take precedence over query for this witness.
 *   variant_external_reference_id?: string, // Byte-sensitive whole-value match on ProductVariant.external_reference_id, preserving whitespace, casing, and Unicode. All exact variant filters must match the same non-archived variant. matched_variant is one deterministic witness; page the nested variant list to enumerate all matches.
 *   barcode?: string, // Full-value match on ProductVariant.barcode, ignoring surrounding whitespace, case, and accents. All exact variant filters must match the same non-archived variant. Does not search the inventory item barcode.
 *   inventory_item_id?: string, // Exact match on ProductVariant.inventory_item_id. Multiple variants may share one inventory item; this does not match or synchronize the inventory item's SKU. On products, all exact variant filters must match the same non-archived variant.
 *   query?: string, // Search across product ID, external reference ID, name, description, SKU, and barcode. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as prod_01. Use a full variant ID to find its product.
 *   delivery_profile_id?: string, // Filter products with at least one non-deleted variant assigned to this delivery profile.
 *   delivery_configuration_status?: list<'configured'|'action_required'|'not_applicable'>, // Filter by aggregated delivery readiness across non-deleted variants. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   sort_by?: 'name'|'created_at'|'updated_at', // Field to sort by. Defaults to created_at; ties are broken by product_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 *   expand?: list<'modifier_set'|'variants'|'variants.modifier_set'>, // Include related objects in the response. Supported expansions: modifier_set, variants, variants.modifier_set. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request. To-many expansions are capped at 250 related objects per path. Products have at most 250 non-archived variants. A page includes at most 500 expanded variants and ends before the first product that would exceed this budget, always returning at least one product. Follow next_page_token; a product's variants are never split across pages.
 * }
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type GiftCardCustomAmountBoundsRequestInput array{
 *   maximum_money: Money, // Largest gift card value buyers can choose, in the face value currency. Currency must be USD. Amount must be between 1 and 200000 minor units, inclusive.
 *   minimum_money: Money, // Smallest gift card value buyers can choose, in the face value currency. Currency must be USD. Amount must be between 1 and 200000 minor units, inclusive.
 * }
 * @phpstan-type GiftCardProductConfigurationRequestInput array{
 *   custom_amount_bounds?: GiftCardCustomAmountBoundsRequestInput, // Minimum and maximum gift card values buyers can choose. Omit for a fixed denomination.
 *   face_value_money: Money, // Gift card value issued for one unit of this variant, in the same currency as its unit price. Currency must be USD. Amount must be between 1 and 200000 minor units, inclusive.
 *   price_mode: 'face_value'|'discounted', // Whether the gift card is sold at its face value or at a discounted price.
 * }
 * @phpstan-type ImageInputSourceURL array{
 *   alt?: string, // Alternative text describing the image for accessibility.
 *   file_id?: string, // The ID of a ready file uploaded with POST /v1/files. Send exactly one of source_url or file_id.
 *   source_reference?: string, // An opaque reference for this attachment, unique within its gallery. Whitespace and case are preserved.
 *   source_url: string, // A public image URL for Flint to fetch, or an untransformed canonical image.url returned by Flint. Send exactly one of source_url or file_id. Canonical Flint URLs attach without another fetch. Flint doesn't download a source_url again while the image it produced is still in this field.
 * }
 * @phpstan-type ImageInputFile array{
 *   alt?: string, // Alternative text describing the image for accessibility.
 *   file_id: string, // The ID of a ready file uploaded with POST /v1/files. Send exactly one of source_url or file_id.
 *   source_reference?: string, // An opaque reference for this attachment, unique within its gallery. Whitespace and case are preserved.
 *   source_url?: string, // A public image URL for Flint to fetch, or an untransformed canonical image.url returned by Flint. Send exactly one of source_url or file_id. Canonical Flint URLs attach without another fetch. Flint doesn't download a source_url again while the image it produced is still in this field.
 * }
 * @phpstan-type ImageInput ImageInputSourceURL|ImageInputFile
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type InventoryItemCreateInput array{
 *   barcode?: string, // Barcode assigned to the new inventory item.
 *   metadata?: MetadataInput, // Caller-owned metadata for the new inventory item.
 *   name: string, // Name of the inventory item to create for this variant. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   sku?: string, // Stock keeping unit assigned to the new inventory item.
 * }
 * @phpstan-type GeneratedLicenseKeyConfigurationInput array{
 *   activation_limit?: int|null, // Maximum active devices per key. Omit or send null for no limit.
 *   email_delivery_enabled?: bool, // Whether Flint emails keys to the buyer. Defaults to true.
 *   key_prefix?: string, // Prefix shown before each generated key. Omit for no prefix.
 *   source: 'generated', // Source of the license keys.
 *   validity_period_days?: int|null, // Days until expiry, counted from when Flint issues a generated key or assigns a pool key. Omit or send null for no expiry.
 * }
 * @phpstan-type PoolLicenseKeyConfigurationInput array{
 *   activation_limit?: int|null, // Maximum active devices per key. Omit or send null for no limit.
 *   email_delivery_enabled?: bool, // Whether Flint emails keys to the buyer. Defaults to true.
 *   license_key_pool_id: string, // Active pool in this merchant and environment. Required when source is pool.
 *   source: 'pool', // Source of the license keys.
 *   validity_period_days?: int|null, // Days until expiry, counted from when Flint issues a generated key or assigns a pool key. Omit or send null for no expiry.
 * }
 * @phpstan-type LicenseKeyConfigurationInput GeneratedLicenseKeyConfigurationInput|PoolLicenseKeyConfigurationInput
 * @phpstan-type QuantityPriceBreakRequestInput array{
 *   minimum_quantity: int, // Minimum whole-number quantity on one line for this price to apply; fractional quantities are not supported. Must strictly increase between entries.
 *   unit_price_money: Money, // Net unit price in the base unit price's currency. Must be below the preceding price, starting with the base unit price. Variant schedules require a positive price. Customer price list schedules can use zero.
 * }
 * @phpstan-type ProductVariantSelectedOptionInput array{
 *   option_name: string, // Name of one of the product's options. Limited to 255 characters (Unicode code points) before trimming surrounding whitespace. Matches case-insensitively after trimming surrounding whitespace. On a variant update, an option that is no longer active is accepted only when the entry matches the variant's current selection for that option; omit it to keep that selection.
 *   value: string, // Value of the named option. Limited to 255 characters (Unicode code points) before trimming surrounding whitespace. Matches the option's values case-insensitively after trimming surrounding whitespace. A value that is no longer active is accepted only on a variant update, when it matches the variant's current selection for that option.
 * }
 * @phpstan-type DimensionsInput array{
 *   height: int|float, // Distance along this dimension, in the specified unit.
 *   length: int|float, // Distance along this dimension, in the specified unit.
 *   unit: 'millimeter'|'centimeter'|'inch', // Length unit for length, width, and height. Use millimeter, centimeter, or inch.
 *   width: int|float, // Distance along this dimension, in the specified unit.
 * }
 * @phpstan-type WeightInput array{
 *   unit: 'gram'|'kilogram'|'ounce'|'pound', // Weight unit. Use gram, kilogram, ounce, or pound.
 *   value: int|float, // Weight measured in the specified unit.
 * }
 * @phpstan-type ProductVariantInput array{
 *   barcode?: string, // Barcode assigned to this sellable item.
 *   compare_at_price_money?: Money|null, // Optional reference unit price for sale display. Must use the same currency and be strictly greater than unit_price_money. Omit or send null for none.
 *   delivery_profile_id?: string, // Delivery profile to assign. Digital and service products require requirement required, resolution_mode manual, and allowed_types exactly [digital] or [service], matching the product type. Omit it to leave delivery not_applicable with no delivery requirement; digital and service products never use a default. Physical products retain their default profile behavior. Fees and gift cards reject profiles.
 *   digital_delivery_url?: string|null, // HTTPS link buyers receive once their order is paid. Omit or send null for no link.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   gift_card_configuration?: GiftCardProductConfigurationRequestInput, // Only valid for product_type gift_card. Omission creates a fixed denomination at unit_price_money. Discounted pricing requires an explicit face_value_money and price_mode discounted.
 *   images?: list<ImageInput>, // The complete desired gallery in display order. The first image is primary. Send [] to clear the gallery.
 *   inventory_item?: InventoryItemCreateInput, // New inventory item to create and track for this variant. Send either inventory_item or inventory_item_id.
 *   inventory_item_id?: string, // Identifier of an existing inventory item to track for this variant. Send either inventory_item_id or inventory_item.
 *   license_key_configuration?: LicenseKeyConfigurationInput|null, // Replaced as a whole. Send every field you want to keep. Supported on physical, digital, and service products. Payment triggers issuance for one-time orders, independent of delivery. Subscription plans accept generated keys. A pool variant can also track an inventory item. Both sources must have stock for checkout. Send null to clear the setting. Omission preserves it on update.
 *   line_item_tax_category?: 'general'|'physical_goods'|'digital_goods'|'software'|'saas'|'services'|'professional_services'|'food'|'prepared_food'|'clothing'|'medical_goods'|'admission', // Flint line-item tax category to store. Omit for a digital product to store digital_goods; explicit categories are preserved. For other product types, omission uses the merchant default.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   modifier_set_id?: string|null, // Attached modifier set. Send null on update to remove it.
 *   name?: string, // Variant name that distinguishes it from the product's other variants. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   position?: int, // Display order among the product's variants, starting at zero. When omitted in the variants array on product create, defaults to the variant's array index. For default_variant, defaults to zero. When creating a variant separately, defaults to the highest position among the product's variants plus one, or zero for the first variant.
 *   quantity_price_breaks?: list<QuantityPriceBreakRequestInput>, // Up to 10 quantity price breaks. Omit the field or send [] for none. Each minimum_quantity is at least 2 and strictly increases. Each unit price is positive, strictly decreases from the previous price starting with the base unit price, and uses the base price's currency. Gift card variants reject a nonempty array. null is invalid.
 *   release_date?: string|null, // Calendar release date in YYYY-MM-DD format. Omit or send null for no release date. Lines created before this date in the merchant timezone are pre-orders.
 *   selected_options?: list<ProductVariantSelectedOptionInput>, // Option name and value selections for this variant. When present on an update, replaces the entire selection. Omit to leave unchanged. Select one active value for every active option. null is invalid.
 *   sku?: string, // Stock keeping unit assigned to this sellable item.
 *   status?: 'active'|'inactive', // Whether the variant is active or inactive. An inactive variant cannot be sold.
 *   taxable?: bool, // Whether this item is subject to tax.
 *   unit_dimensions?: DimensionsInput, // Per-unit measurement. Omitted when unknown.
 *   unit_price_money: array{
 *   amount: int, // Positive amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }, // Base unit price in the currency's smallest unit. It applies below the first quantity price break.
 *   unit_weight?: WeightInput, // Per-unit measurement. Omitted when unknown.
 * }
 * @phpstan-type CreateProductRequestSimple array{
 *   category_handles?: list<string>, // Relationship set of category handles that must already exist. Each handle has 1 to 100 characters (Unicode code points). Unknown handles return RESOURCE_NOT_FOUND. Replaces the whole set when present; send [] to clear it. On PATCH, omission leaves it unchanged. Does not require expected_version.
 *   default_variant: ProductVariantInput, // The single variant to create as the product's default. Send either default_variant or both options and variants.
 *   description?: string, // Description of the product shown to buyers.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   images?: list<ImageInput>, // The complete desired gallery in display order. The first image is primary. Send [] to clear the gallery.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   modifier_set_id?: string|null, // Attached modifier set. Send null on update to remove it.
 *   name: string, // Product name shown to buyers. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   product_type: 'physical'|'service'|'fee'|'digital'|'gift_card', // Kind of goods or service this product represents. New variants of digital products store digital_goods when line_item_tax_category is omitted; explicit categories are preserved.
 *   status?: 'active'|'inactive', // Whether the product is active or inactive. An inactive product's variants cannot be sold.
 *   variant_mode: 'simple', // Selects the variant mode branch.
 * }
 * @phpstan-type CreateProductOptionValueInput array{
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   position?: int, // Display order among the option's values, starting at zero. Defaults to the value's array index when omitted.
 *   status?: 'active'|'inactive', // Whether the value is active or inactive. Active variants cannot newly select an inactive value.
 *   value: string, // Option value shown to buyers, such as Medium.
 * }
 * @phpstan-type CreateProductOptionInput array{
 *   existing_variant_value?: string, // Value of this option given to every active variant that has no active value for it after this request, such as when you add an option to a product that already has active variants. It must match one of this option's active `values`, ignoring case and surrounding whitespace. Flint keeps the selection on each variant and updates names that still match the previous option values or the default name.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name: string, // Option name, such as Size or Color. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   position?: int, // Display order among the product's options, starting at zero. Defaults to the option's array index when omitted.
 *   status?: 'active'|'inactive', // Whether the option is active or inactive. Active variants must select an active value for every active option.
 *   values?: list<CreateProductOptionValueInput>, // Values offered for this option, such as Small, Medium, and Large for Size.
 * }
 * @phpstan-type CreateProductRequestOptioned array{
 *   category_handles?: list<string>, // Relationship set of category handles that must already exist. Each handle has 1 to 100 characters (Unicode code points). Unknown handles return RESOURCE_NOT_FOUND. Replaces the whole set when present; send [] to clear it. On PATCH, omission leaves it unchanged. Does not require expected_version.
 *   description?: string, // Description of the product shown to buyers.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   images?: list<ImageInput>, // The complete desired gallery in display order. The first image is primary. Send [] to clear the gallery.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   modifier_set_id?: string|null, // Attached modifier set. Send null on update to remove it.
 *   name: string, // Product name shown to buyers. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   options: list<CreateProductOptionInput>, // Options and values that distinguish this product's variants. Send with variants instead of default_variant.
 *   product_type: 'physical'|'service'|'fee'|'digital'|'gift_card', // Kind of goods or service this product represents. New variants of digital products store digital_goods when line_item_tax_category is omitted; explicit categories are preserved.
 *   status?: 'active'|'inactive', // Whether the product is active or inactive. An inactive product's variants cannot be sold.
 *   variant_mode: 'optioned', // Selects the variant mode branch.
 *   variants: list<ProductVariantInput>, // The variants of an optioned product, sent together with `options` and without `default_variant`. Each variant selects one active value for every option. At most 100; add more later with `POST /v1/products/{product_id}/variants`.
 * }
 * @phpstan-type CreateProductRequest CreateProductRequestSimple|CreateProductRequestOptioned
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Optional product version last read by the caller.
 * }
 * @phpstan-type GetParams array{
 *   expand?: list<'modifier_set'|'variants'|'variants.modifier_set'>, // Include related objects in the response. Supported expansions: modifier_set, variants, variants.modifier_set. Expand the attached modifier set. Limits: at most 10 unique expand paths per request. To-many expansions are capped at 250 related objects per path. Products have at most 250 non-archived variants.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateProductOptionValueInput array{
 *   metadata?: array<string, string|null>|null, // Complete caller-owned metadata for this option value. Retained option values are replaced as members of the options array, so omitting metadata, sending null, or sending {} clears it. A null-valued key is omitted from the replacement. Values can't be empty strings. Keys starting with flint_ are reserved and cannot be written through the public API.
 *   option_value_id?: string, // Identifier of an existing option value to retain. Omit it to create a new value.
 *   position?: int, // Display order among the option's values, starting at zero. Defaults to the value's array index when omitted.
 *   status?: 'active'|'inactive', // Whether the value is active or inactive. Active variants cannot newly select an inactive value.
 *   value: string, // Option value shown to buyers, such as Medium.
 * }
 * @phpstan-type UpdateProductOptionInput array{
 *   existing_variant_value?: string, // Value of this option given to every active variant that has no active value for it after this request, such as when you add an option to a product that already has active variants. It must match one of this option's active `values`, ignoring case and surrounding whitespace. Flint keeps the selection on each variant and updates names that still match the previous option values or the default name.
 *   metadata?: array<string, string|null>|null, // Complete caller-owned metadata for this option. Retained options are replaced as members of the options array, so omitting metadata, sending null, or sending {} clears it. A null-valued key is omitted from the replacement. Values can't be empty strings. Keys starting with flint_ are reserved and cannot be written through the public API.
 *   name: string, // Option name, such as Size or Color. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   option_id?: string, // Identifier of an existing option to retain. Omit it to create a new option.
 *   position?: int, // Display order among the product's options, starting at zero. Defaults to the option's array index when omitted.
 *   status?: 'active'|'inactive', // Whether the option is active or inactive. Active variants must select an active value for every active option.
 *   values?: list<UpdateProductOptionValueInput>, // Values offered for this option, such as Small, Medium, and Large for Size.
 * }
 * @phpstan-type UpdateProductRequest array{
 *   category_handles?: list<string>, // Relationship set of category handles that must already exist. Each handle has 1 to 100 characters (Unicode code points). Unknown handles return RESOURCE_NOT_FOUND. Replaces the whole set when present; send [] to clear it. On PATCH, omission leaves it unchanged. Does not require expected_version.
 *   default_variant_id?: string|null, // Send null to clear it.
 *   description?: string|null, // Send null to clear it.
 *   expected_version?: int, // Resource version last read by the caller. Required when options or images is present.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   images?: list<ImageInput>, // The complete desired gallery in display order. The first image is primary. Send [] to clear the gallery.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. This operation also limits the metadata object you send, before merging: at most 50 keys, counting null deletions, each key 1 to 256 Unicode code points, and at most 32768 UTF-8 bytes of keys plus values.
 *   modifier_set_id?: string|null, // Attached modifier set. Send null on update to remove it.
 *   name?: string, // Product name shown to buyers. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   options?: list<UpdateProductOptionInput>, // Replaces all product options and values atomically. Include existing option_id and option_value_id values to retain members. Omitted members are archived. Generated names on active variants follow changes to their option values or order. Null is not accepted.
 *   product_type?: 'physical'|'service'|'fee'|'digital'|'gift_card', // Kind of goods or service this product represents. Changing to digital fills unset line_item_tax_category on non-archived variants with digital_goods. Changing away clears categories Flint recorded as set by the type change. Explicit categories are preserved and category changes advance variant versions. Returns 409 ACTION_NOT_ALLOWED with reason mixed_tax_treatment and blocking_resources if a containing bundle would become mixed.
 *   status?: 'active'|'inactive', // Whether the product is active or inactive. An inactive product's variants cannot be sold.
 * }
 * @phpstan-type ListOptionsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'active'|'inactive'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type ListVariantsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'active'|'inactive'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   external_reference_id?: string, // Byte-sensitive whole-value match on ProductVariant.external_reference_id, preserving whitespace, casing, and Unicode.
 *   sku?: string, // Full-value match on ProductVariant.sku, ignoring surrounding whitespace, case, and accents. Does not search the inventory item's SKU.
 *   barcode?: string, // Full-value match on ProductVariant.barcode, ignoring surrounding whitespace, case, and accents. All exact variant filters must match the same non-archived variant. Does not search the inventory item barcode.
 *   inventory_item_id?: string, // Exact match on ProductVariant.inventory_item_id. Multiple variants may share one inventory item; this does not match or synchronize the inventory item's SKU. On products, all exact variant filters must match the same non-archived variant.
 *   query?: string, // Search across variant ID, external reference ID, name, SKU, and barcode. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as var_01.
 *   sort_by?: 'position'|'created_at'|'updated_at'|'unit_price_money', // Field to sort by. Defaults to position; ties are broken by variant_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to asc for position and desc for other sort fields.
 *   delivery_profile_id?: string, // Filter by assigned delivery profile ID.
 *   delivery_configuration_status?: list<'configured'|'action_required'|'not_applicable'>, // Filter by delivery readiness. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 *   expand?: list<'modifier_set'>, // Include related objects in the response. Supported expansions: modifier_set. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type DeleteVariantParams array{
 *   expected_version?: int, // Optional product variant version last read by the caller.
 * }
 * @phpstan-type GetVariantParams array{
 *   expand?: list<'modifier_set'>, // Include related objects in the response. Supported expansions: modifier_set. Expand the attached modifier set. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type UpdateProductVariantRequest array{
 *   barcode?: string|null, // Send null to clear it.
 *   compare_at_price_money?: Money|null, // Reference unit price for sale display. Omit to preserve it; null clears it. Must use the same currency and be strictly greater than the final unit_price_money. Base-price changes must preserve this rule; replace or clear this field in the same request when necessary.
 *   delivery_profile_id?: string|null, // Omit to preserve the assignment. Send null to clear it. Clearing a digital or service variant restores not_applicable with no delivery requirement and never selects a default. Assigned profiles must be required/manual with allowed_types exactly [digital] or [service], matching the product type. Existing order delivery snapshots do not change.
 *   digital_delivery_url?: string|null, // HTTPS link buyers receive once their order is paid. Omit to keep it. Send null to remove it. Existing order lines keep their links.
 *   expected_version?: int, // Resource version last read by the caller. Required when images is present.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   gift_card_configuration?: GiftCardProductConfigurationRequestInput, // Replaces the complete gift card configuration. Omission preserves it. Null is not accepted. Include expected_version to reject a concurrent variant change.
 *   images?: list<ImageInput>, // Replaces the authored variant gallery atomically. Send [] to clear it and resume product-image inheritance.
 *   inventory_item?: InventoryItemCreateInput, // New inventory item to create and track for this variant. Send either inventory_item or inventory_item_id.
 *   inventory_item_id?: string|null, // Inventory item tracked by this variant. Send null to stop tracking inventory.
 *   license_key_configuration?: LicenseKeyConfigurationInput|null, // Replaced as a whole. Send every field you want to keep. Supported on physical, digital, and service products. Payment triggers issuance for one-time orders, independent of delivery. Subscription plans accept generated keys. A pool variant can also track an inventory item. Both sources must have stock for checkout. Send null to clear the setting. Omission preserves it on update.
 *   line_item_tax_category?: 'general'|'physical_goods'|'digital_goods'|'software'|'saas'|'services'|'professional_services'|'food'|'prepared_food'|'clothing'|'medical_goods'|'admission'|null|null, // Flint line-item tax category to store. Send null to clear it and use the merchant default. Returns 409 ACTION_NOT_ALLOWED with reason mixed_tax_treatment and blocking_resources if a containing bundle would become mixed.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. This operation also limits the metadata object you send, before merging: at most 50 keys, counting null deletions, each key 1 to 256 Unicode code points, and at most 32768 UTF-8 bytes of keys plus values.
 *   modifier_set_id?: string|null, // Attached modifier set. Send null on update to remove it.
 *   name?: string|null, // Send null to clear it. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   position?: int, // Display order among the product's variants, starting at zero.
 *   quantity_price_breaks?: list<QuantityPriceBreakRequestInput>, // Complete array of up to 10 quantity price breaks. Replaces the whole array; [] clears it and omission preserves it on update. Minimum quantities start at 2 and strictly increase. Unit prices strictly decrease from the base unit price and use its currency. Gift card variants reject a nonempty array. null is invalid. Include expected_version on update to reject a concurrent variant change.
 *   release_date?: string|null, // Calendar release date in YYYY-MM-DD format. Omit to preserve it; send null to clear it. Existing order line dates do not change.
 *   selected_options?: list<ProductVariantSelectedOptionInput>, // Option name and value selections for this variant. When present on an update, replaces the entire selection. Omit to leave unchanged. Select one active value for every active option. If you omit name, Flint updates a variant name that still matches its previous option values or the default name. null is invalid.
 *   sku?: string|null, // Send null to clear it.
 *   status?: 'active'|'inactive', // Whether the variant is active or inactive. An inactive variant cannot be sold.
 *   taxable?: bool, // Whether this item is subject to tax.
 *   unit_dimensions?: DimensionsInput|null, // Replaces the complete object. Send null to clear it.
 *   unit_price_money?: array{
 *   amount: int, // Positive amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }, // Base unit price in the currency's smallest unit. It applies below the first quantity price break.
 *   unit_weight?: WeightInput|null, // Replaces the complete object. Send null to clear it.
 * }
 */
final class Products extends \Flint\Core\Service
{
    /**
     * List products
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\Product>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/products', [], $params, null);
    }

    /**
     * Create product
     *
     * @param CreateProductRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Product
    {
        return $this->api->call('POST /v1/products', [], $params, $idempotencyKey);
    }

    /**
     * Retire product
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $productId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Product
    {
        return $this->api->call('DELETE /v1/products/{product_id}', [$productId], $params, $idempotencyKey);
    }

    /**
     * Get product
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $productId, #[\SensitiveParameter] array $params = []): \Flint\Model\Product
    {
        return $this->api->call('GET /v1/products/{product_id}', [$productId], $params, null);
    }

    /**
     * Update product
     *
     * @param UpdateProductRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $productId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Product
    {
        return $this->api->call('PATCH /v1/products/{product_id}', [$productId], $params, $idempotencyKey);
    }

    /**
     * List product options
     *
     * @param ListOptionsParams $params
     * @return \Flint\Page<\Flint\Model\ProductOption>
     * @throws \Flint\FlintException
     */
    public function listOptions(string $productId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/products/{product_id}/options', [$productId], $params, null);
    }

    /**
     * Get product option
     *
     * @throws \Flint\FlintException
     */
    public function getOption(string $productId, string $optionId): \Flint\Model\ProductOption
    {
        return $this->api->call('GET /v1/products/{product_id}/options/{option_id}', [$productId, $optionId], null, null);
    }

    /**
     * List product variants
     *
     * @param ListVariantsParams $params
     * @return \Flint\Page<\Flint\Model\ProductVariant>
     * @throws \Flint\FlintException
     */
    public function listVariants(string $productId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/products/{product_id}/variants', [$productId], $params, null);
    }

    /**
     * Create product variant
     *
     * @param ProductVariantInput $params
     * @throws \Flint\FlintException
     */
    public function createVariant(string $productId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ProductVariant
    {
        return $this->api->call('POST /v1/products/{product_id}/variants', [$productId], $params, $idempotencyKey);
    }

    /**
     * Retire product variant
     *
     * @param DeleteVariantParams $params
     * @throws \Flint\FlintException
     */
    public function deleteVariant(string $productId, string $variantId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\ProductVariant
    {
        return $this->api->call('DELETE /v1/products/{product_id}/variants/{variant_id}', [$productId, $variantId], $params, $idempotencyKey);
    }

    /**
     * Get product variant
     *
     * @param GetVariantParams $params
     * @throws \Flint\FlintException
     */
    public function getVariant(string $productId, string $variantId, #[\SensitiveParameter] array $params = []): \Flint\Model\ProductVariant
    {
        return $this->api->call('GET /v1/products/{product_id}/variants/{variant_id}', [$productId, $variantId], $params, null);
    }

    /**
     * Update product variant
     *
     * @param UpdateProductVariantRequest $params
     * @throws \Flint\FlintException
     */
    public function updateVariant(string $productId, string $variantId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ProductVariant
    {
        return $this->api->call('PATCH /v1/products/{product_id}/variants/{variant_id}', [$productId, $variantId], $params, $idempotencyKey);
    }
}

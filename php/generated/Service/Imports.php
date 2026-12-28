<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   import_type?: list<'customers'|'products'|'gift_cards'>, // Return any of these import types. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   status?: list<'draft'|'pending'|'processing'|'completed'|'canceled'|'expired'>, // Return any of these import statuses. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   created_after?: string|\DateTimeInterface, // Exclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   idempotency_key?: string, // Filter by the Idempotency-Key sent when you created the import, after trimming surrounding whitespace. Matching is exact and case-sensitive within your caller namespace. Returns the import's current status and counts.
 * }
 * @phpstan-type CreateImportRequest array{
 *   import_type: 'customers'|'products'|'gift_cards', // The type of records to create.
 *   name?: string, // A label for the import, such as the source file name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   send_webhook_events?: bool, // Send ordinary events for records created or removed by this import.
 * }
 * @phpstan-type CancelParams array{
 * }
 * @phpstan-type ListEntriesParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'pending'|'succeeded'|'failed'|'canceled'>, // Return entries in any of these statuses. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   outcome?: list<'created'|'existing'>, // Return entries with any of these outcomes. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   removal_status?: list<'removed'|'kept'>, // Return entries with any of these removal results. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   key?: string, // Match the source key byte for byte.
 * }
 * @phpstan-type AddressInput array{
 *   city: string, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   country: string, // A real ISO 3166-1 alpha-2 country code. Lowercase codes and surrounding whitespace are rejected.
 *   line1: string, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   line2?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none.
 *   postal_code?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none. Required for US addresses.
 *   state?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none. Required for US addresses.
 * }
 * @phpstan-type CreateCustomerAddressRequest array{
 *   address: AddressInput, // The postal address to save.
 *   is_default_billing?: bool, // Set true to make this the default billing address and remove that default from any other saved address. Defaults to false.
 *   is_default_shipping?: bool, // Set true to make this the default shipping address and remove that default from any other saved address. Defaults to false.
 *   label?: string, // Limited to 100 characters (Unicode code points), counted before surrounding whitespace is trimmed.
 *   phone?: string, // E.164 phone number. Limited to 30 characters (Unicode code points), counted before surrounding whitespace is trimmed.
 *   recipient_name: string, // Limited to 255 characters (Unicode code points), counted before surrounding whitespace is trimmed.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type CustomerOnAccountInput array{
 *   credit_limit_money?: array{
 *   amount: int, // Positive amount in minor currency units.
 *   currency: string, // Three-letter ISO 4217 currency code.
 * }|null, // The most this customer's open invoice balance can reach through on-account checkout orders, in this currency. Null when the customer has no limit. Send null to clear it.
 *   enabled?: bool, // Whether this customer can place orders on account at checkouts that offer it.
 * }
 * @phpstan-type DocumentTaxIDRequestInput array{
 *   country: string, // Two-letter ISO 3166-1 alpha-2 country code.
 *   document_tax_id?: string, // Server-generated identity of an existing entry. Omit when adding an entry.
 *   identifier_type: string, // Provider-independent identifier type, for example vat, gst, or ein. This is an open vocabulary.
 *   region?: string, // State or province of the country, when the ID applies to one region only. Omitted for IDs that apply to the whole country.
 *   value: string, // Full identifier printed on documents. Not verified by Flint.
 * }
 * @phpstan-type TaxIdentityInput array{
 *   legal_name?: string|null, // The merchant's legal name, printed on invoices and credit notes.
 *   registered_address?: AddressInput|null, // Replaced as a whole: send every field you want to keep. The merchant's registered business address, printed on invoices and credit notes.
 *   tax_ids?: list<DocumentTaxIDRequestInput>, // Tax IDs printed on invoices and credit notes, in display order. The list you send replaces the stored one: keep an entry by sending its `document_tax_id`, add one by omitting it, and remove one by leaving the entry out. Send `[]` to remove every tax ID.
 * }
 * @phpstan-type CreateCustomerRequest array{
 *   addresses?: list<CreateCustomerAddressRequest>, // Initial saved addresses, created atomically with the customer. Each entry uses the address-book create shape. At most one entry may be the billing default and one the shipping default. Defaults populate billing_address and shipping_address. Omit or send [] for none. When on_email_conflict is return_existing, an existing customer and its addresses stay unchanged.
 *   customer_since_at?: string|\DateTimeInterface|null, // When this person became your customer. Send an RFC 3339 timestamp at or before the current time. Flint stores the instant in UTC at second precision. Omit or send null to leave it unset.
 *   default_invoice_payment_term_id?: string, // ID of the invoice payment term that applies to this customer's invoices created with `payment_due.type` set to `customer_default`.
 *   email?: string, // Customer email, unique among the environment's customers. Required when `on_email_conflict` is `return_existing`. The local part before @ must be at most 64 octets (UTF-8 bytes).
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   internal_note?: string, // Internal note about this customer. Not returned to customer sessions. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   is_merchant_verified?: bool, // Flag you set on the customer, for example after checking ID in store. Promotion and delivery rules can match it. Flint does not set it; it is unrelated to customer verifications, which prove a buyer controls an email address.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name?: string, // Customer name, up to 255 characters (Unicode code points) after trimming surrounding whitespace. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Joiners and left-to-right and right-to-left marks are allowed. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   on_account?: CustomerOnAccountInput, // Approval and an optional credit limit for orders placed on account.
 *   on_email_conflict?: 'error'|'return_existing', // What to do when an active customer in this environment already has `email`. `error` returns `409 ALREADY_EXISTS` naming that customer. `return_existing` returns that customer unchanged with `200` instead of creating one; it requires `email`. Emails match case-insensitively.
 *   phone?: string, // Customer phone number in E.164 format: a leading `+`, then the country code and number as digits only, such as `+14155551234`, matching `^\+[1-9][0-9]{1,14}$`. Flint trims surrounding whitespace but rejects spaces, hyphens, dots, and parentheses inside the number, so send `+14155550100`, not `+1 (415) 555-0100`. Leave out a national trunk prefix: send `+442079460958`, not `+4402079460958`.
 *   price_list_id?: string|null, // ID of a wholesale price list in this merchant environment. An inactive list can be assigned but does not apply. An archived list returns 409 ACTION_NOT_ALLOWED; a missing list returns 404 RESOURCE_NOT_FOUND. Omit or send null for no direct list.
 *   segment?: string, // Free-form label you assign, such as wholesale, so promotion and delivery rules can match groups of customers. It is not an ID; Flint does not check it against any resource.
 *   tax_exempt?: bool, // Whether Flint treats this customer as exempt from tax on their orders, so it skips tax calculation for them. Defaults to `false`.
 *   tax_identity?: TaxIdentityInput, // Legal name, registered address and tax IDs printed on this customer's invoices and credit notes.
 *   test_clock_id?: string, // Sandbox only. ID of a test clock to create the customer on. The customer, and every subscription created for it, read the clock's time instead of real time. A customer can't be moved to another clock or taken off one. A live credential gets `403 FORBIDDEN` with reason `test_mode_required`.
 * }
 * @phpstan-type ImportEntryRejection array{
 *   message: string, // A plain-text explanation for the person importing the row.
 *   reason: string, // The caller's lowercase snake_case reason for rejecting the row.
 * }
 * @phpstan-type CustomerImportEntryInput array{
 *   customer: CreateCustomerRequest, // The customer to create.
 *   key: string, // The source record key. Matching is byte for byte. Keep personal data out of this field.
 *   source_reference?: string, // Where the entry came from, such as a file line.
 * }|array{
 *   key: string, // The source record key. Matching is byte for byte. Keep personal data out of this field.
 *   rejection: ImportEntryRejection, // Why the caller rejected the row before importing it.
 *   source_reference?: string, // Where the entry came from, such as a file line.
 * }
 * @phpstan-type CreateCustomerImportEntriesRequest array{
 *   entries: list<CustomerImportEntryInput>, // The customer entries to add in submission order.
 *   import_type: 'customers', // The type of records in this batch. Must match the import.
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
 * @phpstan-type ImportOpeningStockInput array{
 *   location_id: string, // The Location where the opening quantity is counted.
 *   on_hand_quantity: int, // The quantity on hand at the Location. Send a whole number because fractional quantities are not supported.
 * }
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
 * @phpstan-type ImportProductVariantInput array{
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
 *   opening_stock?: list<ImportOpeningStockInput>, // Opening quantities at up to 20 distinct Locations. Requires inline inventory_item and inventory write access.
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
 * @phpstan-type ImportProductInputSimple array{
 *   category_handles?: list<string>, // Relationship set of category handles that must already exist. Each handle has 1 to 100 characters (Unicode code points). Unknown handles return RESOURCE_NOT_FOUND. Replaces the whole set when present; send [] to clear it. On PATCH, omission leaves it unchanged. Does not require expected_version.
 *   default_variant: ImportProductVariantInput, // The single variant to create as the product's default. Send either default_variant or both options and variants.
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
 * @phpstan-type ImportProductInputOptioned array{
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
 *   variants: list<ImportProductVariantInput>, // The variants of an optioned product. Each variant selects one active value for every option. Send up to 250 variants.
 * }
 * @phpstan-type ImportProductInput ImportProductInputSimple|ImportProductInputOptioned
 * @phpstan-type ProductImportEntryInput array{
 *   key: string, // The source product key. Matching is byte for byte. Keep personal data out of this field.
 *   product: ImportProductInput, // The product to create with its variants.
 *   source_reference?: string, // Where the entry came from, such as a range of file lines.
 * }|array{
 *   key: string, // The source product key. Matching is byte for byte. Keep personal data out of this field.
 *   rejection: ImportEntryRejection, // Why the caller rejected the row before importing it.
 *   source_reference?: string, // Where the entry came from, such as a range of file lines.
 * }
 * @phpstan-type CreateProductImportEntriesRequest array{
 *   entries: list<ProductImportEntryInput>, // The product entries to add in submission order.
 *   import_type: 'products', // The type of records in this batch. Must match the import.
 * }
 * @phpstan-type GiftCardFundingSourceImportInput array{
 *   customer_id?: string, // ID of the customer the funding is attributed to. Required for `external_payment` and `flint_manual_payment`; optional for `import`.
 *   external_reference_id: string, // Your reference for the payment or import record that funded this value, such as a POS sale ID. Required; 1 to 255 characters.
 *   funding_source_type: 'import', // Where the value came from.
 *   order_id?: string, // ID of the order that funded the value. Required for `flint_manual_payment` and `store_credit`; not accepted for `external_payment` or `import`.
 *   order_manual_payment_id?: string, // ID of the manual payment on the order that funded the value. Required for `flint_manual_payment`.
 *   payment_intent_id?: string, // The original payment for flint_payment or store_credit value. For standalone paid funding, use a captured payment intent without an order_id. Order-linked payments fund purchased cards or store credit through their order.
 *   refund_id?: string, // Refund that issued this value. Present only when funding_source_type is store_credit.
 * }
 * @phpstan-type ImportGiftCardFunding array{
 *   consideration_money?: Money|null, // The amount originally paid, if known.
 *   source: GiftCardFundingSourceImportInput, // The import funding source and its reference in your old system.
 *   source_created_at?: string|\DateTimeInterface, // RFC3339 timestamp.
 *   value_money: Money, // The positive USD balance to import.
 * }
 * @phpstan-type GiftCardNotificationRecipient array{
 *   email: string, // Email address the notification is sent to. The local part before @ must be at most 64 octets (UTF-8 bytes).
 *   message?: string, // Message included in the notification.
 *   name?: string, // Name of the person the notification is addressed to. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   send_at?: string|\DateTimeInterface, // Optional whole-second send time between now and 90 days from now.
 * }
 * @phpstan-type ImportGiftCardInput array{
 *   code?: string, // Existing gift card code, accepted only with funding.source.funding_source_type import. Must contain 8 to 32 letters and digits after removing spaces and hyphens, and at least 12 when it has only digits. Matching ignores case. A 16-character code in Flint's own alphabet also reads O as 0 and I or L as 1. The supplied code is never returned.
 *   currency: 'USD', // ISO 4217 currency code.
 *   customer_id?: string, // The customer associated with this gift card.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   funding: ImportGiftCardFunding, // The existing gift card value to add and its source.
 *   notification?: GiftCardNotificationRecipient, // Optional recipient notification recorded with issuance. Requires commerce.gift_cards.secrets.write in addition to issuance authority.
 * }
 * @phpstan-type GiftCardImportEntryInput array{
 *   gift_card: ImportGiftCardInput, // The gift card and value to import.
 *   key: string, // The ID of the card in your old system. Matching is byte for byte. Keep the gift card code out of this field.
 *   source_reference?: string, // Where the entry came from, such as a file line. Keep the gift card code out of this field.
 * }|array{
 *   key: string, // The ID of the card in your old system. Matching is byte for byte. Keep the gift card code out of this field.
 *   rejection: ImportEntryRejection, // Why the caller rejected the row. Keep the gift card code out of this field.
 *   source_reference?: string, // Where the entry came from, such as a file line. Keep the gift card code out of this field.
 * }
 * @phpstan-type CreateGiftCardImportEntriesRequest array{
 *   entries: list<GiftCardImportEntryInput>, // The gift card entries to add in submission order.
 *   import_type: 'gift_cards', // The type of records in this batch. Must match the import.
 * }
 * @phpstan-type CreateImportEntriesRequest CreateCustomerImportEntriesRequest|CreateProductImportEntriesRequest|CreateGiftCardImportEntriesRequest
 * @phpstan-type RemoveRecordsParams array{
 * }
 * @phpstan-type StartParams array{
 * }
 */
final class Imports extends \Flint\Core\Service
{
    /**
     * List imports
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\Import>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/imports', [], $params, null);
    }

    /**
     * Create an import
     *
     * @param CreateImportRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Import
    {
        return $this->api->call('POST /v1/imports', [], $params, $idempotencyKey);
    }

    /**
     * Get an import
     *
     * @throws \Flint\FlintException
     */
    public function get(string $importId): \Flint\Model\Import
    {
        return $this->api->call('GET /v1/imports/{import_id}', [$importId], null, null);
    }

    /**
     * Cancel an import
     *
     * @param CancelParams $params
     * @throws \Flint\FlintException
     */
    public function cancel(string $importId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Import
    {
        return $this->api->call('POST /v1/imports/{import_id}/cancel', [$importId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * List import entries
     *
     * @param ListEntriesParams $params
     * @return \Flint\Page<\Flint\Model\ImportEntry>
     * @throws \Flint\FlintException
     */
    public function listEntries(string $importId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/imports/{import_id}/entries', [$importId], $params, null);
    }

    /**
     * Add import entries
     *
     * @param CreateImportEntriesRequest $params
     * @throws \Flint\FlintException
     */
    public function createEntries(string $importId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\CreateImportEntriesResult
    {
        return $this->api->call('POST /v1/imports/{import_id}/entries', [$importId], $params, $idempotencyKey);
    }

    /**
     * Remove records created by an import
     *
     * @param RemoveRecordsParams $params
     * @throws \Flint\FlintException
     */
    public function removeRecords(string $importId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Import
    {
        return $this->api->call('POST /v1/imports/{import_id}/remove-records', [$importId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Start an import
     *
     * @param StartParams $params
     * @throws \Flint\FlintException
     */
    public function start(string $importId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Import
    {
        return $this->api->call('POST /v1/imports/{import_id}/start', [$importId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }
}

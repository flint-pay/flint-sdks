<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'draft'|'open'|'changes_requested'|'declined'|'accepted'|'expired'|'canceled'>, // Match any of these quote statuses. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   customer_id?: string, // Exact customer ID.
 *   quote_number?: string, // Exact quote number.
 *   external_reference_id?: string, // Exact external reference ID.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   sort_by?: 'created_at'|'updated_at'|'expires_at', // Field to sort by. Defaults to created_at; ties are broken by quote_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   expand?: list<'customer'|'invoice'>, // Include related objects in the response. Supported expansions: customer, invoice. Expanding customer requires customers.read, and expanding invoice requires commerce.invoices.read. Limits: at most 10 unique expand paths per request.
 *   query?: string, // Search quote ID by prefix and quote number, external reference ID, recipient email, reference, purchase order number, customer name, and customer email by substring.
 * }
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type TaxJurisdictionInput array{
 *   code: string, // Stable opaque Flint jurisdiction key used for equality and report grouping.
 *   country: string, // ISO 3166-1 alpha-2 country code.
 *   level: 'state'|'county'|'city'|'district'|'country'|'province', // The level of government that imposes the tax.
 *   name: string, // Name of the jurisdiction, up to 200 characters. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   state?: string, // Two-letter US state at every level. Elsewhere, the ISO 3166-2 suffix (1 to 3 uppercase letters or digits), required below country level and omitted at country level.
 * }
 * @phpstan-type TaxComponentRequestRequestInput array{
 *   calculation_type?: 'percentage', // How the tax is figured: a percentage of the taxable amount, or a fixed amount.
 *   flat_money?: Money, // The fixed tax amount in the order currency. Send it with a `flat_amount` component; a `percentage` component doesn't take it.
 *   jurisdiction: TaxJurisdictionInput, // The taxing jurisdiction this component's tax is owed to.
 *   percent: int|float, // Tax rate in percentage points, from 0 to 100 with up to four decimal places: `6.5` is 6.5%. Send it with a `percentage` component; a `flat_amount` component doesn't take it.
 *   tax_type: 'sales_tax'|'use_tax'|'vat'|'gst'|'hst'|'pst'|'qst', // The kind of tax this component collects.
 *   taxability_reason?: 'reverse_charge', // Optional reverse-charge treatment. Requires percent 0 and a non-US jurisdiction.
 * }
 * @phpstan-type TaxCalculationRequestRequestInput array{
 *   components: list<TaxComponentRequestRequestInput>, // The tax for this line item or charge, one component per jurisdiction and tax type. Each is a `percentage` tax.
 *   price_mode: 'additive'|'inclusive', // Whether the price this tax applies to already includes the tax.
 * }
 * @phpstan-type OrderCalculatedChargeTaxInput array{
 *   calculation?: TaxCalculationRequestRequestInput, // The tax you supply for this charge. Used when the order's tax `mode` is `external`.
 *   charge_tax_category?: 'service_fee'|'shipping'|'delivery'|'handling'|'surcharge', // Tax category of the charge, which decides its automatic tax: service_fee, shipping, delivery, handling, and surcharge are taxed at the general rate at the charge location, including the store for pickup. A taxable charge without a category fails with `INVALID_REQUEST` and a `NOT_ALLOWED` detail on the charge. Omitted, the charge takes delivery from delivery_fee, shipping from shipping_fee, service_fee from service_fee, and handling from handling_fee; other types take none. The default follows type and is not returned.
 *   taxable?: bool, // Whether the charge is subject to tax.
 * }
 * @phpstan-type QuoteChargeWrite array{
 *   amount_money?: Money, // Fixed charge amount in the order currency. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 *   calculation_basis?: 'subtotal_pre_discount'|'subtotal_post_discount', // Basis for a percentage charge. Quotes refuse this field.
 *   calculation_type: 'amount'|'percent', // Selects a fixed amount or percentage calculation.
 *   description?: string, // The optional description supplied for this object.
 *   fulfillment_id?: string, // A fulfillment reference. Quotes refuse this field.
 *   metadata?: MetadataInput, // Caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 *   name: string, // Display name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   percent?: int|float, // Percentage charge. Quotes take a fixed amount and refuse this field on charges.
 *   quote_charge_id?: string, // Existing member's ID on PATCH.
 *   tax?: OrderCalculatedChargeTaxInput, // Tax settings or tax classification for this object.
 *   type: 'service_fee'|'delivery_fee'|'shipping_fee'|'handling_fee'|'packaging_fee'|'small_order_fee'|'service_area_fee'|'setup_fee'|'installation_fee'|'cleaning_fee'|'booking_fee'|'reservation_fee'|'ticket_fee'|'fulfillment_fee'|'restocking_fee'|'rush_fee'|'other', // The kind of line, charge, or tax selection.
 * }
 * @phpstan-type InvoicePaymentOptionLimitInput array{
 *   max_total_money: Money, // The largest invoice total, in this currency, for which Flint offers the option.
 *   payment_option: 'card'|'apple_pay'|'google_pay'|'affirm'|'ach_debit', // The payment option this cap applies to.
 * }
 * @phpstan-type InvoicePaymentPolicyInput array{
 *   enabled_payment_options: list<'card'|'apple_pay'|'google_pay'|'affirm'|'ach_debit'>, // The payment options the buyer can use on the hosted invoice page. Send at least one.
 *   payment_option_limits?: list<InvoicePaymentOptionLimitInput>, // Caps by payment option and currency. Flint doesn't offer an option when the invoice total in that currency is above its max_total_money.
 *   show_cost_comparison?: bool, // Whether the buyer's invoice shows the estimated savings of a lower-cost payment option. Requires ach_debit and at least one of card, apple_pay, or google_pay.
 * }
 * @phpstan-type InvoiceCollectionInputMerchantDefault array{
 *   mode: 'merchant_default', // How the invoice is collected. merchant_default resolves when the draft is written, and reads return the resolved mode.
 *   payment_method_id?: string|null, // The customer's saved card to charge. Accepted only with automatic. Without one, Flint charges the customer's default card, selected when the invoice is issued. Send null to clear it.
 *   payment_policy?: InvoicePaymentPolicyInput, // The payment options the hosted invoice page offers. Accepted only with buyer_initiated. An explicit policy takes precedence over invoices.payment_policy, then checkout payment options, then the platform default of card, apple_pay, and google_pay. Defaults resolve when the draft is written; later settings changes do not change its stored policy. Wallets appear only on supported devices over HTTPS with the payment domain registered.
 * }
 * @phpstan-type InvoiceCollectionInputBuyerInitiated array{
 *   mode: 'buyer_initiated', // How the invoice is collected. merchant_default resolves when the draft is written, and reads return the resolved mode.
 *   payment_method_id?: string|null, // The customer's saved card to charge. Accepted only with automatic. Without one, Flint charges the customer's default card, selected when the invoice is issued. Send null to clear it.
 *   payment_policy?: InvoicePaymentPolicyInput, // The payment options the hosted invoice page offers. Accepted only with buyer_initiated. An explicit policy takes precedence over invoices.payment_policy, then checkout payment options, then the platform default of card, apple_pay, and google_pay. Defaults resolve when the draft is written; later settings changes do not change its stored policy. Wallets appear only on supported devices over HTTPS with the payment domain registered.
 * }
 * @phpstan-type InvoiceCollectionInputAutomatic array{
 *   mode: 'automatic', // How the invoice is collected. merchant_default resolves when the draft is written, and reads return the resolved mode.
 *   payment_method_id?: string|null, // The customer's saved card to charge. Accepted only with automatic. Without one, Flint charges the customer's default card, selected when the invoice is issued. Send null to clear it.
 *   payment_policy?: InvoicePaymentPolicyInput, // The payment options the hosted invoice page offers. Accepted only with buyer_initiated. An explicit policy takes precedence over invoices.payment_policy, then checkout payment options, then the platform default of card, apple_pay, and google_pay. Defaults resolve when the draft is written; later settings changes do not change its stored policy. Wallets appear only on supported devices over HTTPS with the payment domain registered.
 * }
 * @phpstan-type InvoiceCollectionInputExternal array{
 *   mode: 'external', // How the invoice is collected. merchant_default resolves when the draft is written, and reads return the resolved mode.
 *   payment_method_id?: string|null, // The customer's saved card to charge. Accepted only with automatic. Without one, Flint charges the customer's default card, selected when the invoice is issued. Send null to clear it.
 *   payment_policy?: InvoicePaymentPolicyInput, // The payment options the hosted invoice page offers. Accepted only with buyer_initiated. An explicit policy takes precedence over invoices.payment_policy, then checkout payment options, then the platform default of card, apple_pay, and google_pay. Defaults resolve when the draft is written; later settings changes do not change its stored policy. Wallets appear only on supported devices over HTTPS with the payment domain registered.
 * }
 * @phpstan-type InvoiceCollectionInput InvoiceCollectionInputMerchantDefault|InvoiceCollectionInputBuyerInitiated|InvoiceCollectionInputAutomatic|InvoiceCollectionInputExternal
 * @phpstan-type AddressInput array{
 *   city: string, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   country: string, // A real ISO 3166-1 alpha-2 country code. Lowercase codes and surrounding whitespace are rejected.
 *   line1: string, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   line2?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none.
 *   postal_code?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none. Required for US addresses.
 *   state?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none. Required for US addresses.
 * }
 * @phpstan-type OrderDeliveryDestinationRecipientInput array{
 *   name?: string|null, // Send null to clear it. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   phone?: string|null, // Send null to clear it.
 * }
 * @phpstan-type OrderDeliveryDestinationInput array{
 *   address: AddressInput, // Address to deliver the order's items to.
 *   recipient?: OrderDeliveryDestinationRecipientInput, // Who receives the order.
 * }
 * @phpstan-type QuoteManualDiscountWrite array{
 *   amount_money: Money, // The fixed amount, in the quote's currency.
 *   discount_class?: 'order'|'line_item'|'service_charge', // If supplied, must be order.
 *   name?: string, // Display name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   order_charge_ids?: list<string>, // Target charges on an order. Quotes refuse this field.
 *   order_line_item_ids?: list<string>, // Target lines on an order. Quotes refuse this field.
 *   scope?: 'order'|'line_item', // If supplied, must be order.
 * }
 * @phpstan-type PromotionRefInputPromotionID array{
 *   promotion_code?: string, // Human-entered promotion code to apply.
 *   promotion_id: string, // Promotion to apply by ID, including a code-gated promotion applied without a code. Counts only toward the promotion's `max_uses`. Checkout credentials must use `promotion_code`.
 * }
 * @phpstan-type PromotionRefInputPromotionCode array{
 *   promotion_code: string, // Human-entered promotion code to apply.
 *   promotion_id?: string, // Promotion to apply by ID, including a code-gated promotion applied without a code. Counts only toward the promotion's `max_uses`. Checkout credentials must use `promotion_code`.
 * }
 * @phpstan-type PromotionRefInput PromotionRefInputPromotionID|PromotionRefInputPromotionCode
 * @phpstan-type QuoteDiscountWrite array{
 *   manual: QuoteManualDiscountWrite, // The manual discount and its amount.
 *   quote_discount_id?: string, // Existing member's ID on PATCH.
 * }|array{
 *   promotion: PromotionRefInput, // An order promotion. Quotes refuse this alternative.
 *   quote_discount_id?: string, // Existing member's ID on PATCH.
 * }
 * @phpstan-type InventoryRoutingSourceInputFixedLocation array{
 *   location_id: string, // ID of the fixed Location that serves all demand.
 *   type: 'fixed_location', // How Flint routes demand to Locations.
 * }
 * @phpstan-type InventoryRoutingSourceInputPolicy array{
 *   inventory_allocation_policy_id: string, // ID of the allocation policy that routes demand.
 *   type: 'policy', // How Flint routes demand to Locations.
 * }
 * @phpstan-type InventoryRoutingSourceInputPolicyRevision array{
 *   inventory_allocation_policy_revision_id: string, // ID of the allocation policy revision that routes demand.
 *   type: 'policy_revision', // How Flint routes demand to Locations.
 * }
 * @phpstan-type InventoryRoutingSourceInput InventoryRoutingSourceInputFixedLocation|InventoryRoutingSourceInputPolicy|InventoryRoutingSourceInputPolicyRevision
 * @phpstan-type QuoteLeadTime array{
 *   maximum_days: int, // The upper end of the estimated lead time in days.
 *   minimum_days: int, // The lower end of the estimated lead time in days.
 * }
 * @phpstan-type LineItemFulfillmentOriginRequestInput array{
 *   location_id?: string, // ID of the location the item ships from. Required for `fixed_location`; not accepted for other policies.
 *   origin_policy_type: 'fixed_location'|'inventory_routing'|'method_origin', // How Flint picks the location the item ships from.
 * }
 * @phpstan-type QuoteLineFulfillmentInput array{
 *   allowed_types?: list<string>, // Fulfillment types allowed for this item. Send a non-empty unique list when `requirement` is `required`. `quote` accepts shipment, pickup, and local_delivery. `manual` accepts digital and service.
 *   combination_policy?: 'combine_when_compatible'|'separate_profile'|'separate_line_item'|'fulfill_alone', // Controls which delivery obligations can share a choice group. Required for `quote` resolution; not accepted when `requirement` is `none` or `resolution_mode` is `manual`.
 *   origin_policy?: LineItemFulfillmentOriginRequestInput, // Where the item ships from. Required for `quote` resolution; not accepted for `none` or `manual` resolution.
 *   requirement: 'none'|'required', // Whether this item needs fulfillment. `none` forbids every other fulfillment field.
 *   resolution_mode?: 'quote'|'manual', // `quote` means a delivery quote, the way an order plans delivery at checkout. It is unrelated to this quote. Flint makes no delivery quote for a quote's order; the seller delivers it.
 *   splitting_policy?: 'whole_line_item'|'quantity_split_allowed', // Controls whether a line item's quantity can be split across delivery assignments. Required for `quote` resolution; not accepted when `requirement` is `none` or `resolution_mode` is `manual`.
 * }
 * @phpstan-type GiftCardPurchaseRecipientInput array{
 *   email: string, // Email address the gift card is delivered to. The local part before @ must be at most 64 octets (UTF-8 bytes).
 *   message?: string, // Personal message included with the gift card.
 *   name?: string, // Name of the person receiving the gift card. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   send_at?: string|\DateTimeInterface, // Optional send time between now and 90 days from now. Omission requests immediate recipient notification after funding.
 *   sender_name?: string, // Name to show as the sender in the gift card email, when provided.
 * }
 * @phpstan-type GiftCardPurchaseRequestInput array{
 *   face_value_money?: Money, // Buyer-selected face value within the gift card offer's limits. Currency must be USD. Amount must be between 1 and 200000 minor units, inclusive. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 *   recipient?: GiftCardPurchaseRecipientInput, // Who receives the gift card. `null` when no recipient was set.
 * }
 * @phpstan-type ImageReferenceInput array{
 *   alt?: string, // Alternative text describing the image for accessibility.
 *   url: string, // URL of the image.
 * }
 * @phpstan-type OrderDraftLineItemInventoryDemandInput array{
 *   inventory_item_id: string, // ID of the inventory item each unit of the line item uses.
 *   quantity_per_line_item_unit: int, // Whole-number quantity; fractional quantities are not supported.
 * }
 * @phpstan-type TextModifierInput array{
 *   modifier_group_id: string, // Identifier of the text modifier group. For a group a modifier set owns (source: inline), read it through GET /v1/modifier-sets/{modifier_set_id}; /v1/modifier-groups doesn't return it.
 *   value: string, // Text the buyer entered. Flint trims surrounding whitespace, then checks the length in UTF-8 bytes against the group's `text.min_length` and `text.max_length`. Line breaks are allowed only when the group's `text.multiline` is true.
 * }
 * @phpstan-type OrderLineItemModifierInputCatalogInput array{
 *   metadata?: MetadataInput, // Caller-owned metadata for this selection, returned on the order line item's modifier. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   modifier_id: string, // ID of the existing modifier. Treated as an opaque resource reference; accepted spellings follow resource ID validation. Its resolved price and the resulting line subtotal must satisfy the order money ceiling. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 *   order_line_item_modifier_id?: string, // Existing selection ID to retain during replacement.
 *   quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   text?: TextModifierInput, // The text to use. Send it with a `text` modifier.
 *   type: 'catalog', // Selects the type branch.
 * }
 * @phpstan-type OrderLineItemModifierInputTextInput array{
 *   metadata?: MetadataInput, // Caller-owned metadata for this selection, returned on the order line item's modifier. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   modifier_id?: string, // ID of the existing modifier. Treated as an opaque resource reference; accepted spellings follow resource ID validation. Its resolved price and the resulting line subtotal must satisfy the order money ceiling. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 *   order_line_item_modifier_id?: string, // Existing selection ID to retain during replacement.
 *   quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   text: TextModifierInput, // The text to use. Send it with a `text` modifier.
 *   type: 'text', // Selects the type branch.
 * }
 * @phpstan-type OrderLineItemModifierRequestInput OrderLineItemModifierInputCatalogInput|OrderLineItemModifierInputTextInput
 * @phpstan-type SubscribedLineRequestInput array{
 *   billing_interval: 'daily'|'weekly'|'monthly'|'yearly', // Unit of the billing period the line was bought on. Sent with `billing_interval_count`, the pair must be one of the offer's billing interval options.
 *   billing_interval_count: int, // Number of billing_interval units between charges, from 1 to 365.
 *   subscription_offer_id: string, // Active subscription offer for this catalog variant.
 * }
 * @phpstan-type OrderDraftTaxJurisdictionRequestInput array{
 *   code: string, // Your stable key for the jurisdiction: 1 to 128 letters, digits, `.`, `_`, `:`, or `-`, starting with a letter or digit. Reports group tax by this code.
 *   country: string, // ISO 3166-1 alpha-2 country code.
 *   level: 'state'|'county'|'city'|'district'|'country'|'province', // The level of government that imposes the tax.
 *   name: string, // Name of the jurisdiction, up to 200 characters. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   state?: string, // Two-letter US state at every level. Elsewhere, the ISO 3166-2 suffix (1 to 3 uppercase letters or digits), required below country level and omitted at country level.
 * }
 * @phpstan-type OrderDraftTaxComponentRequestInput array{
 *   calculation_type?: 'percentage', // How the tax is figured: a percentage of the taxable amount, or a fixed amount.
 *   flat_money?: Money, // Flat tax amount. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 *   jurisdiction: OrderDraftTaxJurisdictionRequestInput, // The taxing jurisdiction this component's tax is owed to.
 *   percent: int|float, // Tax rate in percentage points, from 0 to 100 with up to four decimal places: `6.5` is 6.5%. Send it with a `percentage` component; a `flat_amount` component doesn't take it.
 *   tax_type: 'sales_tax'|'use_tax'|'vat'|'gst'|'hst'|'pst'|'qst', // The kind of tax this component collects.
 *   taxability_reason?: 'reverse_charge', // Optional reverse-charge treatment. Requires percent 0 and a non-US jurisdiction.
 * }
 * @phpstan-type OrderDraftLineItemTaxCalculationRequestInput array{
 *   components: list<OrderDraftTaxComponentRequestInput>, // The tax for this line item or charge, one component per jurisdiction and tax type. Each is a `percentage` tax.
 *   price_mode: 'additive'|'inclusive', // Whether the price this tax applies to already includes the tax.
 * }
 * @phpstan-type OrderDraftLineItemTaxRequestInput array{
 *   calculation?: OrderDraftLineItemTaxCalculationRequestInput, // The tax you supply for this line item. Used when the order's tax `mode` is `external`.
 *   line_item_tax_category?: 'general'|'physical_goods'|'digital_goods'|'software'|'saas'|'services'|'professional_services'|'food'|'prepared_food'|'clothing'|'medical_goods'|'admission', // Flint line-item tax category.
 *   taxable?: bool, // Whether the line item is subject to tax.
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
 * @phpstan-type QuoteLineWriteVariant array{
 *   bundle_id?: string, // ID of the catalog bundle.
 *   description?: string, // The optional description supplied for this object.
 *   fulfillment?: QuoteLineFulfillmentInput, // `quote` means a delivery quote, the way an order plans delivery at checkout. It is unrelated to this quote. Flint makes no delivery quote for a quote's order; the seller delivers it.
 *   fulfillment_type?: 'shipment'|'pickup'|'local_delivery', // The agreed physical fulfillment type.
 *   gift_card_purchase?: GiftCardPurchaseRequestInput, // Quotes refuse this field. Sell gift cards through an order.
 *   image?: ImageReferenceInput, // Quotes refuse direct image inputs. Use a catalog product image.
 *   inventory_demands?: list<OrderDraftLineItemInventoryDemandInput>, // Quotes refuse this field. Use a catalog variant or bundle to quote tracked inventory.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   modifiers?: list<OrderLineItemModifierRequestInput>, // Catalog or text modifiers selected on the line.
 *   name?: string, // Display name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   product_type?: 'physical'|'service'|'fee'|'digital', // Classification of a custom line for ACH debit: physical, digital, service, or fee. Omit to leave it unclassified; no default is inferred from fulfillment. Null is not accepted. Does not change tax, delivery, or inventory. On an order line PATCH, omission preserves the classification. Catalog lines use their product's type and reject this input.
 *   quantity?: int, // Number of units, from 1 through 9999. The extended line subtotal, including modifiers, must satisfy the order money ceiling.
 *   quote_line_item_id?: string, // Existing member's ID on PATCH.
 *   subscription?: SubscribedLineRequestInput, // Quotes refuse this field. Sell subscriptions through subscription checkout.
 *   tax?: OrderDraftLineItemTaxRequestInput, // Tax settings or tax classification for this object.
 *   type: 'variant', // Selects the type branch.
 *   unit_dimensions?: DimensionsInput, // Dimensions of one unit. Accepted only for custom lines without variant_id or bundle_id.
 *   unit_price_money?: Money, // Price of one unit. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 *   unit_weight?: WeightInput, // Weight of one unit. Accepted only for custom lines without variant_id or bundle_id.
 *   variant_id: string, // ID of the catalog variant.
 * }
 * @phpstan-type QuoteLineWriteBundle array{
 *   bundle_id: string, // ID of the catalog bundle.
 *   description?: string, // The optional description supplied for this object.
 *   fulfillment?: QuoteLineFulfillmentInput, // `quote` means a delivery quote, the way an order plans delivery at checkout. It is unrelated to this quote. Flint makes no delivery quote for a quote's order; the seller delivers it.
 *   fulfillment_type?: 'shipment'|'pickup'|'local_delivery', // The agreed physical fulfillment type.
 *   gift_card_purchase?: GiftCardPurchaseRequestInput, // Quotes refuse this field. Sell gift cards through an order.
 *   image?: ImageReferenceInput, // Quotes refuse direct image inputs. Use a catalog product image.
 *   inventory_demands?: list<OrderDraftLineItemInventoryDemandInput>, // Quotes refuse this field. Use a catalog variant or bundle to quote tracked inventory.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   modifiers?: list<OrderLineItemModifierRequestInput>, // Catalog or text modifiers selected on the line.
 *   name?: string, // Display name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   product_type?: 'physical'|'service'|'fee'|'digital', // Classification of a custom line for ACH debit: physical, digital, service, or fee. Omit to leave it unclassified; no default is inferred from fulfillment. Null is not accepted. Does not change tax, delivery, or inventory. On an order line PATCH, omission preserves the classification. Catalog lines use their product's type and reject this input.
 *   quantity?: int, // Number of units, from 1 through 9999. The extended line subtotal, including modifiers, must satisfy the order money ceiling.
 *   quote_line_item_id?: string, // Existing member's ID on PATCH.
 *   subscription?: SubscribedLineRequestInput, // Quotes refuse this field. Sell subscriptions through subscription checkout.
 *   tax?: OrderDraftLineItemTaxRequestInput, // Tax settings or tax classification for this object.
 *   type: 'bundle', // Selects the type branch.
 *   unit_dimensions?: DimensionsInput, // Dimensions of one unit. Accepted only for custom lines without variant_id or bundle_id.
 *   unit_price_money?: Money, // Price of one unit. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 *   unit_weight?: WeightInput, // Weight of one unit. Accepted only for custom lines without variant_id or bundle_id.
 *   variant_id?: string, // ID of the catalog variant.
 * }
 * @phpstan-type QuoteLineWriteCustom array{
 *   bundle_id?: string, // ID of the catalog bundle.
 *   description?: string, // The optional description supplied for this object.
 *   fulfillment: QuoteLineFulfillmentInput, // `quote` means a delivery quote, the way an order plans delivery at checkout. It is unrelated to this quote. Flint makes no delivery quote for a quote's order; the seller delivers it.
 *   fulfillment_type?: 'shipment'|'pickup'|'local_delivery', // The agreed physical fulfillment type.
 *   gift_card_purchase?: GiftCardPurchaseRequestInput, // Quotes refuse this field. Sell gift cards through an order.
 *   image?: ImageReferenceInput, // Quotes refuse direct image inputs. Use a catalog product image.
 *   inventory_demands?: list<OrderDraftLineItemInventoryDemandInput>, // Quotes refuse this field. Use a catalog variant or bundle to quote tracked inventory.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   modifiers?: list<OrderLineItemModifierRequestInput>, // Catalog or text modifiers selected on the line.
 *   name: string, // Display name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   product_type?: 'physical'|'service'|'fee'|'digital', // Classification of a custom line for ACH debit: physical, digital, service, or fee. Omit to leave it unclassified; no default is inferred from fulfillment. Null is not accepted. Does not change tax, delivery, or inventory. On an order line PATCH, omission preserves the classification. Catalog lines use their product's type and reject this input.
 *   quantity?: int, // Number of units, from 1 through 9999. The extended line subtotal, including modifiers, must satisfy the order money ceiling.
 *   quote_line_item_id?: string, // Existing member's ID on PATCH.
 *   subscription?: SubscribedLineRequestInput, // Quotes refuse this field. Sell subscriptions through subscription checkout.
 *   tax?: OrderDraftLineItemTaxRequestInput, // Tax settings or tax classification for this object.
 *   type: 'custom', // Selects the type branch.
 *   unit_dimensions?: DimensionsInput, // Dimensions of one unit. Accepted only for custom lines without variant_id or bundle_id.
 *   unit_price_money: Money, // Price of one unit. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 *   unit_weight?: WeightInput, // Weight of one unit. Accepted only for custom lines without variant_id or bundle_id.
 *   variant_id?: string, // ID of the catalog variant.
 * }
 * @phpstan-type QuoteLineWrite QuoteLineWriteVariant|QuoteLineWriteBundle|QuoteLineWriteCustom
 * @phpstan-type InvoicePaymentDueInputNone array{
 *   due_date?: string, // Calendar due date in YYYY-MM-DD format, interpreted in the invoice timezone (UTC when absent). Required with date and not accepted with any other type. The date must be today or later when creating or updating a draft.
 *   invoice_payment_term_id?: string, // The active payment term to apply. Required with payment_terms and not accepted with any other type.
 *   type: 'none', // How the due date is set. customer_default and merchant_default resolve when the draft is written, and reads return the resolved type. Sending payment_terms on a draft captures the term's current revision again.
 * }
 * @phpstan-type InvoicePaymentDueInputDate array{
 *   due_date: string, // Calendar due date in YYYY-MM-DD format, interpreted in the invoice timezone (UTC when absent). Required with date and not accepted with any other type. The date must be today or later when creating or updating a draft.
 *   invoice_payment_term_id?: string, // The active payment term to apply. Required with payment_terms and not accepted with any other type.
 *   type: 'date', // How the due date is set. customer_default and merchant_default resolve when the draft is written, and reads return the resolved type. Sending payment_terms on a draft captures the term's current revision again.
 * }
 * @phpstan-type InvoicePaymentDueInputPaymentTerms array{
 *   due_date?: string, // Calendar due date in YYYY-MM-DD format, interpreted in the invoice timezone (UTC when absent). Required with date and not accepted with any other type. The date must be today or later when creating or updating a draft.
 *   invoice_payment_term_id: string, // The active payment term to apply. Required with payment_terms and not accepted with any other type.
 *   type: 'payment_terms', // How the due date is set. customer_default and merchant_default resolve when the draft is written, and reads return the resolved type. Sending payment_terms on a draft captures the term's current revision again.
 * }
 * @phpstan-type InvoicePaymentDueInputCustomerDefault array{
 *   due_date?: string, // Calendar due date in YYYY-MM-DD format, interpreted in the invoice timezone (UTC when absent). Required with date and not accepted with any other type. The date must be today or later when creating or updating a draft.
 *   invoice_payment_term_id?: string, // The active payment term to apply. Required with payment_terms and not accepted with any other type.
 *   type: 'customer_default', // How the due date is set. customer_default and merchant_default resolve when the draft is written, and reads return the resolved type. Sending payment_terms on a draft captures the term's current revision again.
 * }
 * @phpstan-type InvoicePaymentDueInputMerchantDefault array{
 *   due_date?: string, // Calendar due date in YYYY-MM-DD format, interpreted in the invoice timezone (UTC when absent). Required with date and not accepted with any other type. The date must be today or later when creating or updating a draft.
 *   invoice_payment_term_id?: string, // The active payment term to apply. Required with payment_terms and not accepted with any other type.
 *   type: 'merchant_default', // How the due date is set. customer_default and merchant_default resolve when the draft is written, and reads return the resolved type. Sending payment_terms on a draft captures the term's current revision again.
 * }
 * @phpstan-type InvoicePaymentDueInput InvoicePaymentDueInputNone|InvoicePaymentDueInputDate|InvoicePaymentDueInputPaymentTerms|InvoicePaymentDueInputCustomerDefault|InvoicePaymentDueInputMerchantDefault
 * @phpstan-type InvoiceScheduleAmountSpecificationFixedInput array{
 *   amount_money: Money, // The amount to collect, in the invoice currency. Required with fixed and not accepted with any other type.
 *   percent?: int|float, // Percentage of pricing_amounts.total_money to collect, greater than 0 and at most 100, with up to four decimal places. Required with percentage and not accepted with any other type.
 *   type: 'fixed', // How the entry's amount is set.
 * }
 * @phpstan-type InvoiceScheduleAmountSpecificationPercentageInput array{
 *   amount_money?: Money, // The amount to collect, in the invoice currency. Required with fixed and not accepted with any other type.
 *   percent: int|float, // Percentage of pricing_amounts.total_money to collect, greater than 0 and at most 100, with up to four decimal places. Required with percentage and not accepted with any other type.
 *   type: 'percentage', // How the entry's amount is set.
 * }
 * @phpstan-type InvoiceScheduleAmountSpecificationRemainingBalanceInput array{
 *   amount_money?: Money, // The amount to collect, in the invoice currency. Required with fixed and not accepted with any other type.
 *   percent?: int|float, // Percentage of pricing_amounts.total_money to collect, greater than 0 and at most 100, with up to four decimal places. Required with percentage and not accepted with any other type.
 *   type: 'remaining_balance', // How the entry's amount is set.
 * }
 * @phpstan-type InvoiceScheduleAmountSpecificationInput InvoiceScheduleAmountSpecificationFixedInput|InvoiceScheduleAmountSpecificationPercentageInput|InvoiceScheduleAmountSpecificationRemainingBalanceInput
 * @phpstan-type InvoiceScheduleDueWriteAtIssue array{
 *   due_date?: string, // Calendar due date in YYYY-MM-DD format in the invoice timezone (UTC when absent). Required for date and must be today or later. Accepted only for date.
 *   type: 'at_issue', // How the entry's due time is set.
 * }
 * @phpstan-type InvoiceScheduleDueWriteDate array{
 *   due_date: string, // Calendar due date in YYYY-MM-DD format in the invoice timezone (UTC when absent). Required for date and must be today or later. Accepted only for date.
 *   type: 'date', // How the entry's due time is set.
 * }
 * @phpstan-type InvoiceScheduleDueWriteInvoiceDueDate array{
 *   due_date?: string, // Calendar due date in YYYY-MM-DD format in the invoice timezone (UTC when absent). Required for date and must be today or later. Accepted only for date.
 *   type: 'invoice_due_date', // How the entry's due time is set.
 * }
 * @phpstan-type InvoiceScheduleDueWriteOnRequest array{
 *   due_date?: string, // Calendar due date in YYYY-MM-DD format in the invoice timezone (UTC when absent). Required for date and must be today or later. Accepted only for date.
 *   type: 'on_request', // How the entry's due time is set.
 * }
 * @phpstan-type InvoiceScheduleDueWrite InvoiceScheduleDueWriteAtIssue|InvoiceScheduleDueWriteDate|InvoiceScheduleDueWriteInvoiceDueDate|InvoiceScheduleDueWriteOnRequest
 * @phpstan-type QuoteScheduleWriteDeposit array{
 *   amount_specification: InvoiceScheduleAmountSpecificationInput, // How the schedule entry's amount is calculated.
 *   due: InvoiceScheduleDueWrite, // At issue means at quote acceptance. The quote must resolve to payment_due.type none for the balance to be due on request.
 *   kind: 'deposit', // The entry's role in the payment schedule.
 *   quote_schedule_entry_id?: string, // Existing member's ID on PATCH.
 * }
 * @phpstan-type QuoteScheduleWriteInstallment array{
 *   amount_specification: InvoiceScheduleAmountSpecificationInput, // How the schedule entry's amount is calculated.
 *   due: InvoiceScheduleDueWrite, // At issue means at quote acceptance. The quote must resolve to payment_due.type none for the balance to be due on request.
 *   kind: 'installment', // The entry's role in the payment schedule.
 *   quote_schedule_entry_id?: string, // Existing member's ID on PATCH.
 * }
 * @phpstan-type QuoteScheduleWriteBalance array{
 *   amount_specification: InvoiceScheduleAmountSpecificationInput, // How the schedule entry's amount is calculated.
 *   due: InvoiceScheduleDueWrite, // At issue means at quote acceptance. The quote must resolve to payment_due.type none for the balance to be due on request.
 *   kind: 'balance', // The entry's role in the payment schedule.
 *   quote_schedule_entry_id?: string, // Existing member's ID on PATCH.
 * }
 * @phpstan-type QuoteScheduleWrite QuoteScheduleWriteDeposit|QuoteScheduleWriteInstallment|QuoteScheduleWriteBalance
 * @phpstan-type OrderTaxCalculationInputAutomatic array{
 *   mode: 'automatic', // Who supplies the tax: Flint's tax connection (`automatic`) or you (`external`).
 *   price_mode: 'additive'|'inclusive', // Whether prices already include tax. `automatic` mode and flat order taxes require `additive`.
 * }
 * @phpstan-type OrderTaxJurisdictionInput array{
 *   code: string, // Your stable key for the jurisdiction: 1 to 128 letters, digits, `.`, `_`, `:`, or `-`, starting with a letter or digit. Reports group tax by this code.
 *   country: string, // ISO 3166-1 alpha-2 country code.
 *   level: 'state'|'county'|'city'|'district'|'country'|'province', // The level of government that imposes the tax.
 *   name: string, // Name of the jurisdiction, up to 200 characters. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   state?: string, // Two-letter US state at every level. Elsewhere, the ISO 3166-2 suffix (1 to 3 uppercase letters or digits), required below country level and omitted at country level.
 * }
 * @phpstan-type OrderTaxComponentInput array{
 *   calculation_type?: 'flat_amount', // How the tax is figured: a percentage of the taxable amount, or a fixed amount.
 *   flat_money: Money, // Flat tax in the order currency. The amount must be at least 1 minor unit; otherwise Flint fails with `INVALID_REQUEST` and an `INVALID_VALUE` detail on `flat_money`. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 *   jurisdiction: OrderTaxJurisdictionInput, // The taxing jurisdiction this component's tax is owed to.
 *   percent?: int|float, // Tax rate in percentage points, from 0 to 100 with up to four decimal places: `6.5` is 6.5%. Send it with a `percentage` component; a `flat_amount` component doesn't take it.
 *   tax_type?: 'retail_delivery_fee', // The kind of tax this component collects.
 * }
 * @phpstan-type OrderTaxCalculationInputExternal array{
 *   components?: list<OrderTaxComponentInput>, // Flat order taxes, such as a retail delivery fee. Send them in `external` mode; `automatic` mode doesn't accept them.
 *   components_source?: 'provided'|'callback', // Where external tax components come from. `provided` (the default): you send components for every line item and charge with an amount. `callback`: Flint asks the environment's selected tax calculation callback for them whenever tax would be recalculated, and refuses components, `line_item_calculations`, `charge_calculations`, and `delivery_charge_calculation` in requests. A request that needs an evaluation while no active callback is selected returns `409 ACTION_NOT_ALLOWED` with reason `configuration_required`.
 *   mode: 'external', // Who supplies the tax: Flint's tax connection (`automatic`) or you (`external`).
 *   price_mode: 'additive'|'inclusive', // Whether prices already include tax. `automatic` mode and flat order taxes require `additive`.
 * }
 * @phpstan-type OrderTaxCalculationInput OrderTaxCalculationInputAutomatic|OrderTaxCalculationInputExternal
 * @phpstan-type TaxJurisdictionRequestInput array{
 *   code: string, // Stable opaque Flint jurisdiction key used for equality and report grouping.
 *   country: string, // ISO 3166-1 alpha-2 country code.
 *   level: 'state'|'county'|'city'|'district'|'country'|'province', // The level of government that imposes the tax.
 *   name: string, // Name of the jurisdiction, up to 200 characters. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   state?: string, // Two-letter US state at every level. Elsewhere, the ISO 3166-2 suffix (1 to 3 uppercase letters or digits), required below country level and omitted at country level.
 * }
 * @phpstan-type TaxComponentRequestInput array{
 *   calculation_type?: 'percentage', // How the tax is figured: a percentage of the taxable amount, or a fixed amount.
 *   flat_money?: Money, // The fixed tax amount in the order currency. Send it with a `flat_amount` component; a `percentage` component doesn't take it.
 *   jurisdiction: TaxJurisdictionRequestInput, // The taxing jurisdiction this component's tax is owed to.
 *   percent: int|float, // Tax rate in percentage points, from 0 to 100 with up to four decimal places: `6.5` is 6.5%. Send it with a `percentage` component; a `flat_amount` component doesn't take it.
 *   tax_type: 'sales_tax'|'use_tax'|'vat'|'gst'|'hst'|'pst'|'qst', // The kind of tax this component collects.
 *   taxability_reason?: 'reverse_charge', // Optional reverse-charge treatment. Requires percent 0 and a non-US jurisdiction.
 * }
 * @phpstan-type DeliveryChargeTaxCalculationRequestInput array{
 *   components: list<TaxComponentRequestInput>, // The tax copied onto each delivery charge, one percentage component per jurisdiction and tax type.
 *   mode?: 'external', // Optional. If you send it, it must be `external`, because delivery charge templates apply only to orders that use external tax.
 *   price_mode: 'additive'|'inclusive', // Whether the delivery charge already includes the tax.
 * }
 * @phpstan-type OrderTaxExemptionInputCustomer array{
 *   type: 'customer', // Required selector. customer uses the linked customer; none ignores customer exemptions; order supplies a declaration.
 * }
 * @phpstan-type OrderTaxExemptionInputNone array{
 *   type: 'none', // Required selector. customer uses the linked customer; none ignores customer exemptions; order supplies a declaration.
 * }
 * @phpstan-type CustomerTaxExemptionCoverageAllStatesInput array{
 *   country: 'US', // Country covered by this exemption. Only US is accepted. Uses ISO 3166-1 alpha-2 country codes.
 *   states?: list<'AL'|'AK'|'AZ'|'AR'|'CA'|'CO'|'CT'|'DE'|'DC'|'FL'|'GA'|'HI'|'ID'|'IL'|'IN'|'IA'|'KS'|'KY'|'LA'|'ME'|'MD'|'MA'|'MI'|'MN'|'MS'|'MO'|'MT'|'NE'|'NV'|'NH'|'NJ'|'NM'|'NY'|'NC'|'ND'|'OH'|'OK'|'OR'|'PA'|'RI'|'SC'|'SD'|'TN'|'TX'|'UT'|'VT'|'VA'|'WA'|'WV'|'WI'|'WY'>, // US postal state codes or DC. Required for states and forbidden for all_states.
 *   type: 'all_states', // Choose all_states or states explicitly.
 * }
 * @phpstan-type CustomerTaxExemptionCoverageStatesInput array{
 *   country: 'US', // Country covered by this exemption. Only US is accepted. Uses ISO 3166-1 alpha-2 country codes.
 *   states: list<'AL'|'AK'|'AZ'|'AR'|'CA'|'CO'|'CT'|'DE'|'DC'|'FL'|'GA'|'HI'|'ID'|'IL'|'IN'|'IA'|'KS'|'KY'|'LA'|'ME'|'MD'|'MA'|'MI'|'MN'|'MS'|'MO'|'MT'|'NE'|'NV'|'NH'|'NJ'|'NM'|'NY'|'NC'|'ND'|'OH'|'OK'|'OR'|'PA'|'RI'|'SC'|'SD'|'TN'|'TX'|'UT'|'VT'|'VA'|'WA'|'WV'|'WI'|'WY'>, // US postal state codes or DC. Required for states and forbidden for all_states.
 *   type: 'states', // Choose all_states or states explicitly.
 * }
 * @phpstan-type CustomerTaxExemptionCoverageInput CustomerTaxExemptionCoverageAllStatesInput|CustomerTaxExemptionCoverageStatesInput
 * @phpstan-type OrderTaxExemptionInputOrder array{
 *   certificate_number?: string, // Merchant's exemption certificate number. Optional for type order.
 *   coverage: CustomerTaxExemptionCoverageInput, // Replaced as a whole: send every field you want to keep. Required for type order. Covers all US states or an explicit list of states and DC.
 *   description?: string, // Explanation of the exemption. Required when reason is other; optional for every other reason. Up to 500 characters.
 *   evidence_reference?: string, // Merchant-only reference to the supporting document. Never shown to buyers or printed on buyer documents.
 *   reason: 'federal_government'|'state_or_local_government'|'tribal_government'|'foreign_diplomat'|'charitable_organization'|'religious_organization'|'educational_organization'|'resale'|'agricultural_production'|'industrial_production'|'direct_pay_permit'|'direct_mail'|'other', // Required for type order. other requires description; description is optional for every other reason.
 *   type: 'order', // Required selector. customer uses the linked customer; none ignores customer exemptions; order supplies a declaration.
 * }
 * @phpstan-type OrderTaxExemptionInput OrderTaxExemptionInputCustomer|OrderTaxExemptionInputNone|OrderTaxExemptionInputOrder
 * @phpstan-type OrderTaxLocationPostalAddressInput array{
 *   country?: string, // ISO 3166-1 alpha-2 country code.
 *   postal_code: string, // One line of text. Line breaks and control characters, including text-direction overrides and isolates, are invalid.
 * }
 * @phpstan-type OrderTaxLocationInputPostalCode array{
 *   address: OrderTaxLocationPostalAddressInput, // The address to calculate tax from.
 *   address_source?: 'provided', // Where the tax address comes from. The only accepted value is provided, which is the default.
 *   address_type: 'postal_code', // The kind of address you are sending.
 * }
 * @phpstan-type OrderTaxLocationFullAddressInput array{
 *   city: string, // One line of text. Line breaks and control characters, including text-direction overrides and isolates, are invalid.
 *   country: string, // ISO 3166-1 alpha-2 country code.
 *   line1: string, // One line of text. Line breaks and control characters, including text-direction overrides and isolates, are invalid.
 *   line2?: string, // One line of text. Line breaks and control characters, including text-direction overrides and isolates, are invalid.
 *   postal_code?: string, // One line of text. Line breaks and control characters, including text-direction overrides and isolates, are invalid.
 *   state?: string, // One line of text. Line breaks and control characters, including text-direction overrides and isolates, are invalid.
 * }
 * @phpstan-type OrderTaxLocationInputFullAddress array{
 *   address: OrderTaxLocationFullAddressInput, // The address to calculate tax from.
 *   address_source?: 'provided', // Where the tax address comes from. The only accepted value is provided, which is the default.
 *   address_type: 'tax_address'|'billing_address'|'shipping_address', // The kind of address you are sending.
 * }
 * @phpstan-type OrderTaxLocationInput OrderTaxLocationInputPostalCode|OrderTaxLocationInputFullAddress
 * @phpstan-type OrderTaxInput array{
 *   calculation?: OrderTaxCalculationInput, // How tax is calculated: automatically through Flint's tax connection, or from components you supply.
 *   delivery_charge_calculation?: DeliveryChargeTaxCalculationRequestInput, // Percentage tax template copied onto every positive delivery charge generated by checkout, including paid pickup. Allowed only with external tax. Changing it leaves existing charges unchanged; use tax.charge_calculations to override those. A new selection copies the template again. Set it before issuing an invoice; the invoice freezes it with the order.
 *   enabled?: bool, // Whether Flint calculates tax. When exemption is the only tax field, omission uses the merchant's tax defaults. Other tax inputs default to true. When false, calculation, location, delivery_charge_calculation, and exemption must be omitted.
 *   exemption?: OrderTaxExemptionInput, // Replaced as a whole: send every field you want to keep. Defaults to customer assessment on create: the customer's blanket tax_exempt flag, then applicable exemption records. Cannot be null.
 *   location?: OrderTaxLocationInput, // The address Flint calculates automatic tax at for items and charges without a fulfillment destination of their own.
 * }
 * @phpstan-type CreateQuoteRequest array{
 *   buyer_note?: string|null, // Note visible to the buyer. Send null to clear it. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   cc_emails?: list<string>, // Copy addresses supplied by the seller. Changing customers preserves them unless this field is sent.
 *   charges?: list<QuoteChargeWrite>, // Charges are owned members. Sending this array on PATCH replaces the collection and requires expected_version. Keep an ID to update a member, omit it to add one, and omit a member to remove it.
 *   collection?: InvoiceCollectionInput, // How payment will be collected on the resulting invoice.
 *   customer_id: string, // Customer the quote is for.
 *   delivery_destination?: OrderDeliveryDestinationInput|null, // Address and recipient supplied by the seller. Changing customers preserves it unless this field is sent.
 *   delivery_terms?: 'included'|'billed_separately'|null|null, // Send null to clear it.
 *   discounts?: list<QuoteDiscountWrite>, // Discounts are owned members. Sending this array on PATCH replaces the collection and requires expected_version. Keep an ID to update a member, omit it to add one, and omit a member to remove it.
 *   expires_at?: string|\DateTimeInterface|null, // RFC3339 timestamp. Send null to clear it.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   footer?: string|null, // Terms and fine print. Send null to clear it.
 *   internal_note?: string|null, // Note for the seller's team. Send null to clear it. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   inventory_routing_source?: InventoryRoutingSourceInput|null, // How Flint selects a location for tracked stock.
 *   lead_time?: QuoteLeadTime|null, // The estimated minimum and maximum lead time.
 *   line_items: list<QuoteLineWrite>, // Line items are owned members. Sending this array on PATCH replaces the collection and requires expected_version. Keep an ID to update a member, omit it to add one, and omit a member to remove it.
 *   memo?: string|null, // Message to the buyer. Send null to clear it.
 *   metadata?: MetadataInput, // Caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 *   payment_due?: InvoicePaymentDueInput, // How the invoice's due date is set.
 *   po_number?: string|null, // Purchase order number. Send null to clear it.
 *   recipient_email?: string|null, // Email address for the quote. When omitted on create or when changing to a different customer, Flint uses that customer’s email or null if they have none. An explicit email or null takes precedence. The local part before @ must be at most 64 octets (UTF-8 bytes).
 *   reference?: string|null, // Printed reference. Send null to clear it.
 *   schedule_entries?: list<QuoteScheduleWrite>, // Schedule entries are owned members. Sending this array on PATCH replaces the collection and requires expected_version. Keep an ID to update a member, omit it to add one, and omit a member to remove it.
 *   tax?: OrderTaxInput|null, // Tax settings or tax classification for this object.
 * }
 * @phpstan-type GetParams array{
 *   expand?: list<'customer'|'invoice'>, // Include related objects in the response. Supported expansions: customer, invoice. Expanding customer requires customers.read, and expanding invoice requires commerce.invoices.read. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type UpdateQuoteRequest array{
 *   buyer_note?: string|null, // Note visible to the buyer. Send null to clear it. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   cc_emails?: list<string>, // Copy addresses supplied by the seller. Changing customers preserves them unless this field is sent.
 *   charges?: list<QuoteChargeWrite>, // Charges are owned members. Sending this array on PATCH replaces the collection and requires expected_version. Keep an ID to update a member, omit it to add one, and omit a member to remove it.
 *   collection?: InvoiceCollectionInput, // How payment will be collected on the resulting invoice.
 *   customer_id?: string, // Customer the quote is for.
 *   delivery_destination?: OrderDeliveryDestinationInput|null, // Address and recipient supplied by the seller. Changing customers preserves it unless this field is sent.
 *   delivery_terms?: 'included'|'billed_separately'|null|null, // Send null to clear it.
 *   discounts?: list<QuoteDiscountWrite>, // Discounts are owned members. Sending this array on PATCH replaces the collection and requires expected_version. Keep an ID to update a member, omit it to add one, and omit a member to remove it.
 *   expected_version?: int, // Version last read by the caller. Required when sending line_items, charges, discounts, or schedule_entries.
 *   expires_at?: string|\DateTimeInterface|null, // RFC3339 timestamp. Send null to clear it.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   footer?: string|null, // Terms and fine print. Send null to clear it.
 *   internal_note?: string|null, // Note for the seller's team. Send null to clear it. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   inventory_routing_source?: InventoryRoutingSourceInput|null, // How Flint selects a location for tracked stock.
 *   lead_time?: QuoteLeadTime|null, // The estimated minimum and maximum lead time.
 *   line_items?: list<QuoteLineWrite>, // Line items are owned members. Sending this array on PATCH replaces the collection and requires expected_version. Keep an ID to update a member, omit it to add one, and omit a member to remove it.
 *   memo?: string|null, // Message to the buyer. Send null to clear it.
 *   metadata?: MetadataInput, // Caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 *   payment_due?: InvoicePaymentDueInput, // How the invoice's due date is set.
 *   po_number?: string|null, // Purchase order number. Send null to clear it.
 *   recipient_email?: string|null, // Email address for the quote. When omitted on create or when changing to a different customer, Flint uses that customer’s email or null if they have none. An explicit email or null takes precedence. The local part before @ must be at most 64 octets (UTF-8 bytes).
 *   reference?: string|null, // Printed reference. Send null to clear it.
 *   schedule_entries?: list<QuoteScheduleWrite>, // Schedule entries are owned members. Sending this array on PATCH replaces the collection and requires expected_version. Keep an ID to update a member, omit it to add one, and omit a member to remove it.
 *   tax?: OrderTaxInput|null, // Tax settings or tax classification for this object.
 * }
 * @phpstan-type AcceptQuoteRequest array{
 *   accepted_by_name: string, // Name of the person accepting.
 *   expected_quote_revision_id: string, // Revision of the quote the buyer agrees to.
 *   expected_version?: int, // Version last read by the caller.
 *   note?: string, // Private note about how the buyer accepted.
 *   po_number?: string, // Purchase order number to print on the invoice.
 * }
 * @phpstan-type CancelQuoteRequest array{
 *   expected_version?: int, // Version last read by the caller.
 * }
 * @phpstan-type DeclineQuoteRequest array{
 *   expected_version?: int, // Version last read by the caller.
 *   message?: string, // The buyer's message. Render it as plain text.
 * }
 * @phpstan-type RequestQuoteChangesRequest array{
 *   expected_version?: int, // Version last read by the caller.
 *   message: string, // The buyer's message. Render it as plain text.
 * }
 * @phpstan-type SendQuoteRequest array{
 *   delivery_mode?: 'email'|'caller_managed'|'merchant_default', // How the quote reaches its recipient. Omit it to use merchant_default.
 *   expected_version?: int, // Version last read by the caller.
 * }
 */
final class Quotes extends \Flint\Core\Service
{
    /**
     * List quotes
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\Quote>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/quotes', [], $params, null);
    }

    /**
     * Create a quote
     *
     * @param CreateQuoteRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Quote
    {
        return $this->api->call('POST /v1/quotes', [], $params, $idempotencyKey);
    }

    /**
     * Get a quote
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $quoteId, #[\SensitiveParameter] array $params = []): \Flint\Model\Quote
    {
        return $this->api->call('GET /v1/quotes/{quote_id}', [$quoteId], $params, null);
    }

    /**
     * Update a quote
     *
     * @param UpdateQuoteRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $quoteId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Quote
    {
        return $this->api->call('PATCH /v1/quotes/{quote_id}', [$quoteId], $params, $idempotencyKey);
    }

    /**
     * Accept a quote and issue its invoice
     *
     * @param AcceptQuoteRequest $params
     * @throws \Flint\FlintException
     */
    public function accept(string $quoteId, #[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\AcceptQuoteResult
    {
        return $this->api->call('POST /v1/quotes/{quote_id}/accept', [$quoteId], $params, $idempotencyKey);
    }

    /**
     * Cancel a quote
     *
     * @param CancelQuoteRequest $params
     * @throws \Flint\FlintException
     */
    public function cancel(string $quoteId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Quote
    {
        return $this->api->call('POST /v1/quotes/{quote_id}/cancel', [$quoteId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Record a decline
     *
     * @param DeclineQuoteRequest $params
     * @throws \Flint\FlintException
     */
    public function decline(string $quoteId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Quote
    {
        return $this->api->call('POST /v1/quotes/{quote_id}/decline', [$quoteId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Download quote PDF
     *
     * @throws \Flint\FlintException
     */
    public function getPDF(string $quoteId): \Flint\Download
    {
        return $this->api->call('GET /v1/quotes/{quote_id}/pdf', [$quoteId], null, null);
    }

    /**
     * Record a request for a change
     *
     * @param RequestQuoteChangesRequest $params
     * @throws \Flint\FlintException
     */
    public function requestChanges(string $quoteId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Quote
    {
        return $this->api->call('POST /v1/quotes/{quote_id}/request-changes', [$quoteId], $params, $idempotencyKey);
    }

    /**
     * Send a quote
     *
     * @param SendQuoteRequest $params
     * @throws \Flint\FlintException
     */
    public function send(string $quoteId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Quote
    {
        return $this->api->call('POST /v1/quotes/{quote_id}/send', [$quoteId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }
}

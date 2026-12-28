<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   customer_id?: string, // Filter by customer ID.
 *   product_id?: string, // Filter to orders with any line item referencing this product ID. Bundle lines don't match their component products. An unknown product ID returns an empty page.
 *   variant_id?: string, // Filter to orders with any line item referencing this variant ID. Bundle lines don't match their component variants. An unknown variant ID returns an empty page.
 *   email?: string, // Filter to orders whose buyer_email or linked customer's email equals this address, ignoring case and any whitespace stored around it, with accents preserved. Requires one bare email address without surrounding whitespace.
 *   order_id?: list<string>, // Exact-match filter on order IDs. Matches any of up to 100 distinct IDs. Unknown IDs and orders outside your merchant or environment are absent. Other filters still apply, and results keep the list's ordering and pagination. Keep the same ID set on subsequent pages.
 *   closed_reason?: list<'invoice_voided'|'paid'|'closed_by_merchant'|'checkout_expired'|'written_off'|'superseded'|'return_resolution_canceled'|'other'>, // Why a closed order closed. Matches orders closed for any reason given. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   status?: list<'open'|'closed'>, // Order status: open or closed. Selecting open and closed includes both statuses. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   payment_status?: list<'unpaid'|'partially_paid'|'paid'>, // Filter by settled collection status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   refund_status?: list<'none'|'partially_refunded'|'refunded'>, // Filter by refund progress. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   fulfillment_status?: list<'not_fulfilled'|'partially_fulfilled'|'fulfilled'|'canceled'|'not_applicable'|'closed'>, // Filter by aggregate order fulfillment status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   order_number?: string, // Filter by merchant-visible order number.
 *   has_backordered_quantity?: bool, // Filter by whether any tracked line has units waiting for stock. False includes orders with no backordered units.
 *   has_unassigned_fulfillment_quantity?: bool, // Filter by whether any required fulfillment quantity is unassigned. True includes orders with a positive sum of line fulfillment_quantities.unassigned_quantity; false includes orders with no unassigned quantity, including orders that need no fulfillment.
 *   has_unshipped_quantity?: bool, // Match orders whose has_unshipped_quantity equals true or false. Combine with payment_status to find paid orders still waiting for handoff.
 *   is_on_payment_terms?: bool, // Filter by whether the order is on payment terms.
 *   has_invoice?: bool, // Filter by whether invoice_id is set. True includes orders whose link points to a voided invoice. False includes orders without a current link, even if they have historical invoices. To find those invoices, filter the invoice list by order_id.
 *   has_open_fulfillment?: bool, // Filter by whether the order has an open fulfillment. A fulfillment remains open until it completes, is canceled, fails, or is marked as a no-show. False includes orders with no fulfillments.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   origin?: list<'virtual_terminal'|'payment_link'|'shop'|'checkout'|'api'|'subscription'|'invoice'>, // Filter by order origin. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   query?: string, // Search across order_id, order number, external_reference_id, fulfillment external_reference_id, buyer_email, notes, and line item names and SKUs. With customer read access (`customers.read` for API credentials), the query also matches the linked customer’s name. Use email or customer_id to filter by the linked customer’s email or ID. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as ord_01.
 *   subscription_id?: string, // Filter by subscription ID.
 *   subscription_delivery_changed?: bool, // Filter by whether the subscriber changed delivery after this order was paid.
 *   return_id?: string, // Filter by the Return that created a replacement order.
 *   return_resolution_id?: string, // Filter by the ReturnResolution that created a replacement order.
 *   shop_id?: string, // Filter by Flint shop ID.
 *   payment_link_id?: string, // Filter by the payment link whose checkout created the order.
 *   min_amount?: int, // Inclusive lower bound on pricing_amounts.total_money.amount. Requires currency.
 *   max_amount?: int, // Inclusive upper bound on pricing_amounts.total_money.amount. Requires currency.
 *   currency?: string, // ISO 4217 currency for min_amount and max_amount.
 *   sort_by?: 'created_at'|'updated_at'|'settlement_amounts.outstanding_money'|'pricing_amounts.total_money', // Field to sort by. Defaults to created_at; ties are broken by order_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 *   expand?: list<'customer'|'invoice'|'subscription'|'subscription_plan'>, // Include related objects in the response. Supported expansions: customer, invoice, subscription, subscription_plan. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type SubscriptionDeliveryDestinationInputCustomerAddress array{
 *   customer_address_id: string, // ID of the customer's saved address. Flint copies it, so later edits to the saved address don't change the subscription.
 *   type: 'customer_address', // Selects one of the customer's saved addresses as the destination.
 * }
 * @phpstan-type AddressInput array{
 *   city: string, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   country: string, // A real ISO 3166-1 alpha-2 country code. Lowercase codes and surrounding whitespace are rejected.
 *   line1: string, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   line2?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none.
 *   postal_code?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none. Required for US addresses.
 *   state?: string|null, // Nonempty after surrounding whitespace is trimmed. Limits count Unicode code points after trimming. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. Send null or omit it when the address has none. Required for US addresses.
 * }
 * @phpstan-type SubscriptionDeliveryDestinationInputAddress array{
 *   address: AddressInput, // Delivery address. Flint saves a copy with the subscription.
 *   type: 'address', // Selects a new address as the destination.
 * }
 * @phpstan-type SubscriptionDeliveryDestinationInput SubscriptionDeliveryDestinationInputCustomerAddress|SubscriptionDeliveryDestinationInputAddress
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type DeliverySelectionRecipientRequest array{
 *   email?: string|null, // Recipient email address. Limited to 254 characters (Unicode code points), counted before surrounding whitespace is trimmed. When the selected delivery option requires it, payment needs it: send it with this selection or a later one. Send null to clear it. The local part before @ must be at most 64 octets (UTF-8 bytes).
 *   name?: string|null, // Recipient name. Limited to 200 characters (Unicode code points), counted before surrounding whitespace is trimmed. When the selected delivery option requires it, payment needs it: send it with this selection or a later one. Send null to clear it. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   phone?: string|null, // Recipient phone number. After surrounding whitespace is trimmed, use + followed by 7 through 15 ASCII digits, with a nonzero first digit. Limited to 16 characters (Unicode code points), counted before trimming. When the selected delivery option requires it, payment needs it: send it with this selection or a later one. Send null to clear it.
 * }
 * @phpstan-type OrderDeliveryInput array{
 *   delivery_method_id: string, // The exact delivery method to quote and select. Flint refuses an unavailable method instead of choosing another.
 *   destination: SubscriptionDeliveryDestinationInput, // Address to serve, supplied directly or selected from the order customer's saved addresses. The resolved address is returned as delivery_destination.
 *   expected_amount_money?: Money, // Optional price guard. A changed delivery amount returns delivery_requote_required with the current amount in details, without changing the order, selection or hold.
 *   inventory_reservation_ids?: list<string>, // Merchant cart reservations to credit in the quote and adopt atomically into the selected hold. Only matching held item and location units are adopted; unused and committed units stay with their source reservation. Remaining demand uses available stock. Ineligible IDs are refused as not found.
 *   recipient?: DeliverySelectionRecipientRequest, // Name, email and phone for the person receiving this delivery.
 *   type: 'shipment'|'local_delivery', // How the selected method delivers the order.
 * }
 * @phpstan-type OrderDeliveryDestinationRecipientInput array{
 *   name?: string|null, // Send null to clear it. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   phone?: string|null, // Send null to clear it.
 * }
 * @phpstan-type OrderDeliveryDestinationInput array{
 *   address: AddressInput, // Address to deliver the order's items to.
 *   recipient?: OrderDeliveryDestinationRecipientInput, // Who receives the order.
 * }
 * @phpstan-type ManualDiscountInput array{
 *   amount_money: Money, // Fixed discount to apply to the order. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 *   discount_class?: 'order'|'line_item'|'service_charge', // Which part of the order the discount reduces.
 *   name: string, // Name of the discount. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   order_charge_ids?: list<string>, // IDs of the charges this discount reduces.
 *   order_line_item_ids?: list<string>, // IDs of the order line items this discount applies to.
 *   scope?: 'order'|'line_item', // Whether the discount applies to the whole order or to specific line items. Send `discount_class` instead of `scope`; a conflicting pair is refused.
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
 * @phpstan-type CreateOrderDiscountPromotion array{
 *   manual?: ManualDiscountInput, // A discount you set by hand, with a name and an amount.
 *   promotion: PromotionRefInput, // The promotion to apply.
 * }
 * @phpstan-type CreateOrderDiscountManual array{
 *   manual: ManualDiscountInput, // A discount you set by hand, with a name and an amount.
 *   promotion?: PromotionRefInput, // The promotion to apply.
 * }
 * @phpstan-type LoyaltyRewardRefInput array{
 *   loyalty_reward_id: string, // The reward to apply.
 * }
 * @phpstan-type CreateOrderDiscountLoyaltyReward array{
 *   loyalty_reward: LoyaltyRewardRefInput, // A loyalty reward to apply.
 *   manual?: ManualDiscountInput, // A discount you set by hand, with a name and an amount.
 *   promotion?: PromotionRefInput, // The promotion to apply.
 * }
 * @phpstan-type CreateOrderDiscount CreateOrderDiscountPromotion|CreateOrderDiscountManual|CreateOrderDiscountLoyaltyReward
 * @phpstan-type OrderHandoverInputCarryOut array{
 *   location_id: string, // Active location with a complete address where the buyer receives the goods. Inventory and automatic tax use this location.
 *   type: 'carry_out', // Selects whether goods are handed over at payment or held for pickup.
 * }
 * @phpstan-type OrderHandoverInputPickup array{
 *   location_id: string, // Active location with a complete address where the buyer receives the goods. Inventory and automatic tax use this location.
 *   timezone?: string, // IANA timezone for displaying the pickup window. Defaults to the location timezone, then the merchant timezone, then UTC.
 *   type: 'pickup', // Selects whether goods are handed over at payment or held for pickup.
 *   window_end_at?: string|\DateTimeInterface, // End of the pickup window, as an RFC 3339 timestamp. Requires window_start_at and must be after it and at most 24 hours later.
 *   window_start_at?: string|\DateTimeInterface, // Promised pickup time, as an RFC 3339 timestamp. Past times are accepted.
 * }
 * @phpstan-type OrderHandoverInput OrderHandoverInputCarryOut|OrderHandoverInputPickup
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
 * @phpstan-type LineItemFulfillmentOriginRequestInput array{
 *   location_id?: string, // ID of the location the item ships from. Required for `fixed_location`; not accepted for other policies.
 *   origin_policy_type: 'fixed_location'|'inventory_routing'|'method_origin', // How Flint picks the location the item ships from.
 * }
 * @phpstan-type LineItemFulfillmentRequestInput array{
 *   allowed_types?: list<string>, // Fulfillment types allowed for this item. Send a non-empty unique list when `requirement` is `required`. `quote` accepts shipment, pickup, and local_delivery. `manual` accepts digital and service.
 *   combination_policy?: 'combine_when_compatible'|'separate_profile'|'separate_line_item'|'fulfill_alone', // Controls which delivery obligations can share a choice group. Required for `quote` resolution; not accepted when `requirement` is `none` or `resolution_mode` is `manual`.
 *   origin_policy?: LineItemFulfillmentOriginRequestInput, // Where the item ships from. Required for `quote` resolution; not accepted for `none` or `manual` resolution.
 *   requirement: 'none'|'required', // Whether this item needs fulfillment. `none` forbids every other fulfillment field.
 *   resolution_mode?: 'quote'|'manual', // How Flint resolves fulfillment. Required when `requirement` is `required`.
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
 * @phpstan-type MetadataInput array<string, string>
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
 * @phpstan-type CreateOrderLineItemInputVariant array{
 *   bundle_id?: string, // ID of the bundle to add. A catalog line item sends this or `variant_id`; a custom line item sends neither.
 *   description?: string, // Description of the item as it appears on the order.
 *   fulfillment?: LineItemFulfillmentRequestInput, // Required on line items without variant_id or bundle_id, and rejected on catalog lines, which use the catalog's delivery settings. Send {"requirement": "none"} when nothing is delivered. For manual digital or service delivery, send requirement required, resolution_mode manual, and allowed_types containing digital or service.
 *   gift_card_purchase?: GiftCardPurchaseRequestInput, // Buyer-selected face value and recipient for a gift_card variant. The server freezes the offer and resolves consideration per unit. Omit to purchase the reference denomination without a recipient.
 *   image?: ImageReferenceInput, // Image of the item as it appears on the order.
 *   inventory_demands?: list<OrderDraftLineItemInventoryDemandInput>, // Inventory items and quantities each unit of the line takes from stock.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   modifiers?: list<OrderLineItemModifierRequestInput>, // Modifiers sold with the item, each chosen from the catalog or typed as text.
 *   name?: string, // Name of the item as it appears on the order. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   product_type?: 'physical'|'service'|'fee'|'digital', // Classification of a custom line for ACH debit: physical, digital, service, or fee. Omit to leave it unclassified; no default is inferred from fulfillment. Null is not accepted. Does not change tax, delivery, or inventory. On an order line PATCH, omission preserves the classification. Catalog lines use their product's type and reject this input.
 *   quantity?: int, // Number of units, from 1 through 9999. The extended line subtotal, including modifiers, must satisfy the order money ceiling.
 *   subscription?: SubscribedLineRequestInput, // Selected recurring terms for this variant. Lines with the same cadence start one subscription after payment.
 *   tax?: OrderDraftLineItemTaxRequestInput, // How tax applies to this line item.
 *   type: 'variant', // Selects the type branch.
 *   unit_dimensions?: DimensionsInput, // Dimensions of one unit. Accepted only for custom lines without variant_id or bundle_id.
 *   unit_price_money?: Money, // Price of one unit. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 *   unit_weight?: WeightInput, // Weight of one unit. Accepted only for custom lines without variant_id or bundle_id.
 *   variant_id: string, // ID of the product variant to add. A catalog line item sends this or `bundle_id`; a custom line item sends neither.
 * }
 * @phpstan-type CreateOrderLineItemInputBundle array{
 *   bundle_id: string, // ID of the bundle to add. A catalog line item sends this or `variant_id`; a custom line item sends neither.
 *   description?: string, // Description of the item as it appears on the order.
 *   fulfillment?: LineItemFulfillmentRequestInput, // Required on line items without variant_id or bundle_id, and rejected on catalog lines, which use the catalog's delivery settings. Send {"requirement": "none"} when nothing is delivered. For manual digital or service delivery, send requirement required, resolution_mode manual, and allowed_types containing digital or service.
 *   gift_card_purchase?: GiftCardPurchaseRequestInput, // Buyer-selected face value and recipient for a gift_card variant. The server freezes the offer and resolves consideration per unit. Omit to purchase the reference denomination without a recipient.
 *   image?: ImageReferenceInput, // Image of the item as it appears on the order.
 *   inventory_demands?: list<OrderDraftLineItemInventoryDemandInput>, // Inventory items and quantities each unit of the line takes from stock.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   modifiers?: list<OrderLineItemModifierRequestInput>, // Modifiers sold with the item, each chosen from the catalog or typed as text.
 *   name?: string, // Name of the item as it appears on the order. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   product_type?: 'physical'|'service'|'fee'|'digital', // Classification of a custom line for ACH debit: physical, digital, service, or fee. Omit to leave it unclassified; no default is inferred from fulfillment. Null is not accepted. Does not change tax, delivery, or inventory. On an order line PATCH, omission preserves the classification. Catalog lines use their product's type and reject this input.
 *   quantity?: int, // Number of units, from 1 through 9999. The extended line subtotal, including modifiers, must satisfy the order money ceiling.
 *   subscription?: SubscribedLineRequestInput, // Selected recurring terms for this variant. Lines with the same cadence start one subscription after payment.
 *   tax?: OrderDraftLineItemTaxRequestInput, // How tax applies to this line item.
 *   type: 'bundle', // Selects the type branch.
 *   unit_dimensions?: DimensionsInput, // Dimensions of one unit. Accepted only for custom lines without variant_id or bundle_id.
 *   unit_price_money?: Money, // Price of one unit. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 *   unit_weight?: WeightInput, // Weight of one unit. Accepted only for custom lines without variant_id or bundle_id.
 *   variant_id?: string, // ID of the product variant to add. A catalog line item sends this or `bundle_id`; a custom line item sends neither.
 * }
 * @phpstan-type CreateOrderLineItemInputCustom array{
 *   bundle_id?: string, // ID of the bundle to add. A catalog line item sends this or `variant_id`; a custom line item sends neither.
 *   description?: string, // Description of the item as it appears on the order.
 *   fulfillment: LineItemFulfillmentRequestInput, // Required on line items without variant_id or bundle_id, and rejected on catalog lines, which use the catalog's delivery settings. Send {"requirement": "none"} when nothing is delivered. For manual digital or service delivery, send requirement required, resolution_mode manual, and allowed_types containing digital or service.
 *   gift_card_purchase?: GiftCardPurchaseRequestInput, // Buyer-selected face value and recipient for a gift_card variant. The server freezes the offer and resolves consideration per unit. Omit to purchase the reference denomination without a recipient.
 *   image?: ImageReferenceInput, // Image of the item as it appears on the order.
 *   inventory_demands?: list<OrderDraftLineItemInventoryDemandInput>, // Inventory items and quantities each unit of the line takes from stock.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   modifiers?: list<OrderLineItemModifierRequestInput>, // Modifiers sold with the item, each chosen from the catalog or typed as text.
 *   name: string, // Name of the item as it appears on the order. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   product_type?: 'physical'|'service'|'fee'|'digital', // Classification of a custom line for ACH debit: physical, digital, service, or fee. Omit to leave it unclassified; no default is inferred from fulfillment. Null is not accepted. Does not change tax, delivery, or inventory. On an order line PATCH, omission preserves the classification. Catalog lines use their product's type and reject this input.
 *   quantity?: int, // Number of units, from 1 through 9999. The extended line subtotal, including modifiers, must satisfy the order money ceiling.
 *   subscription?: SubscribedLineRequestInput, // Selected recurring terms for this variant. Lines with the same cadence start one subscription after payment.
 *   tax?: OrderDraftLineItemTaxRequestInput, // How tax applies to this line item.
 *   type: 'custom', // Selects the type branch.
 *   unit_dimensions?: DimensionsInput, // Dimensions of one unit. Accepted only for custom lines without variant_id or bundle_id.
 *   unit_price_money: Money, // Price of one unit. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 *   unit_weight?: WeightInput, // Weight of one unit. Accepted only for custom lines without variant_id or bundle_id.
 *   variant_id?: string, // ID of the product variant to add. A catalog line item sends this or `bundle_id`; a custom line item sends neither.
 * }
 * @phpstan-type CreateOrderLineItemInput CreateOrderLineItemInputVariant|CreateOrderLineItemInputBundle|CreateOrderLineItemInputCustom
 * @phpstan-type CreateOrderTipAmount array{
 *   amount_money: Money, // Flat requested tip in the order currency. The amount must be at least 1 minor unit; otherwise, Flint returns INVALID_REQUEST with param requested_tip.amount_money.amount. For USD orders, the tip also cannot exceed the larger of $1,000 or the post-discount merchandise subtotal. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 *   calculation_type: 'amount', // Selects the calculation type branch.
 *   description?: string, // Optional description that stays on the tip for your reporting.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name?: string, // Optional name that stays on the tip for your reporting. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   percent?: int|float, // Requested tip percentage from 1 through 100, calculated from the post-discount merchandise subtotal.
 * }
 * @phpstan-type CreateOrderTipPercent array{
 *   amount_money?: Money, // Flat requested tip in the order currency. The amount must be at least 1 minor unit; otherwise, Flint returns INVALID_REQUEST with param requested_tip.amount_money.amount. For USD orders, the tip also cannot exceed the larger of $1,000 or the post-discount merchandise subtotal. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 *   calculation_type: 'percent', // Selects the calculation type branch.
 *   description?: string, // Optional description that stays on the tip for your reporting.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name?: string, // Optional name that stays on the tip for your reporting. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   percent: int|float, // Requested tip percentage from 1 through 100, calculated from the post-discount merchandise subtotal.
 * }
 * @phpstan-type CreateOrderTip CreateOrderTipAmount|CreateOrderTipPercent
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
 * @phpstan-type CreateOrderRequest array{
 *   buyer_note?: string, // A note to the buyer. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   client_reference?: string, // Your reference for the buyer or cart. Requires an API key or partner app token. Send 1 to 255 characters without a NUL character. Flint preserves every character, and the reference cannot change after creation.
 *   customer_id?: string, // ID of the customer this order belongs to.
 *   delivery?: OrderDeliveryInput, // Quotes the exact delivery method and atomically selects it with its charge and inventory hold. Requires orders-write and delivery-write. Shipment and local delivery with one choice group are supported. Cannot be combined with delivery_destination or handover.
 *   delivery_destination?: OrderDeliveryDestinationInput, // Shipment or local-delivery destination for an order created without a delivery selection.
 *   discounts?: list<CreateOrderDiscount>, // Discounts applied to the order, each with its amount, status, and the line items and charges it covers.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   handover?: OrderHandoverInput, // Sets the location where the buyer receives the goods. Choose carry_out to hand them over at payment or pickup to hold them for collection. Neither requires a delivery selection. Cannot be combined with delivery_destination.
 *   internal_note?: string, // A note for your team. Buyer reads leave it out. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   inventory_routing_source?: InventoryRoutingSourceInput, // Where tracked demand is routed. When no source is stored or sent, Flint uses settings.inventory.default_routing_source, then the active Location in the current environment that has had inventory allocation enabled the longest. If no Location is eligible, send a routing source or configure the merchant default. The order stores the resolved source.
 *   line_items: list<CreateOrderLineItemInput>, // Items the order sells, each with its pricing, tax, and fulfillment quantities.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   requested_tip?: CreateOrderTip, // Optional requested tip. Its effective amount must satisfy the CreateOrderTip limit.
 *   tax?: OrderTaxInput, // Tax settings for the order.
 * }
 * @phpstan-type GetParams array{
 *   expand?: list<'customer'|'fulfillments.packages'|'fulfillments.shipments'|'invoice'|'payment_intents'|'subscription'|'subscription_plan'>, // Include related objects in the response. Supported expansions: customer, fulfillments.packages, fulfillments.shipments, invoice, payment_intents, subscription, subscription_plan. For merchant credentials, expansion requires the base order read scope plus the read scope for each expanded resource. The invoice expansion requires commerce.invoices.read. Limits: at most 10 unique expand paths per request. To-many expansions are capped at 20 related objects per path. Checkout session credentials can expand only fulfillments.packages, fulfillments.shipments.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type TaxCalculationRequestInput array{
 *   components: list<TaxComponentRequestInput>, // The tax for this line item or charge, one component per jurisdiction and tax type. Each is a `percentage` tax.
 *   price_mode: 'additive'|'inclusive', // Whether the price this tax applies to already includes the tax.
 * }
 * @phpstan-type OrderChargeTaxAssignment array{
 *   calculation: TaxCalculationRequestInput, // The tax you supply for this charge.
 *   order_charge_id: string, // ID of the order charge this tax applies to.
 * }
 * @phpstan-type OrderLineItemTaxAssignment array{
 *   calculation: TaxCalculationRequestInput, // The tax you supply for this line item.
 *   order_line_item_id: string, // ID of the order line item this tax applies to.
 * }
 * @phpstan-type OrderTaxUpdateInput array{
 *   calculation?: OrderTaxCalculationInput, // How tax is calculated: automatically through Flint's tax connection, or from components you supply.
 *   charge_calculations?: list<OrderChargeTaxAssignment>, // Replace calculations for the listed components and keep unlisted calculations. Allowed only when the order uses external tax, including a switch in this request. Settled components cannot be changed.
 *   delivery_charge_calculation?: DeliveryChargeTaxCalculationRequestInput|null, // Percentage tax template copied onto every positive delivery charge generated by checkout, including paid pickup. Allowed only with external tax. Changing it leaves existing charges unchanged; use tax.charge_calculations to override those. A new selection copies the template again. Set it before issuing an invoice; the invoice freezes it with the order. Send null to clear it.
 *   enabled?: bool, // Whether Flint calculates tax. When exemption is the only tax field, omission keeps the order's current value. Other tax inputs default to true. When you send false, calculation, location, delivery_charge_calculation, exemption, and calculation assignments must be omitted.
 *   exemption?: OrderTaxExemptionInput, // Replaced as a whole: send every field you want to keep. Omission preserves the prior selection; null is rejected. Cannot change after tax commits; a change returns 409 ACTION_NOT_ALLOWED with reason payment_collected.
 *   line_item_calculations?: list<OrderLineItemTaxAssignment>, // Replace calculations for the listed components and keep unlisted calculations. Allowed only when the order uses external tax, including a switch in this request. Settled components cannot be changed.
 *   location?: OrderTaxLocationInput, // The address Flint calculates automatic tax at for items and charges without a fulfillment destination of their own.
 * }
 * @phpstan-type UpdateOrderRequest array{
 *   buyer_note?: string|null, // Buyer-provided note about this order, such as a gift message or purchase preference. Send null to clear it. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   catalog_price_behavior?: 'keep'|'reprice', // Defaults to keep, preserving frozen prices. Send reprice with an explicit non-null customer_id to refresh every catalog variant line on an open, unpaid order. Reassigning resolves the new customer’s direct list, then segment list, then variant pricing. Subscription-owned prices remain locked. If any catalog line’s variant is no longer for sale, reprice is refused; remove that line first.
 *   customer_id?: string, // Customer to attach. Cannot be null or cleared. Reassignment requires catalog_price_behavior: reprice, which resolves the new customer’s direct list, then segment list, then variant pricing.
 *   delivery?: OrderDeliveryInput|null, // Complete replacement delivery preference. Omit to leave unchanged. Requires expected_version, orders-write and delivery-write. Send null to clear a provisional direct-order selection, its charge and hold. Draft invoice orders are allowed until issue; checkout-owned, subscription-owned, paid and locked orders are refused. Change delivery separately from delivery_destination, handover and shipping charge calculations.
 *   delivery_destination?: OrderDeliveryDestinationInput|null, // Complete replacement destination. Allowed while the order is open and unpaid and no delivery selection controls it. A merchant may also correct a paid subscription signup or renewal before shipment by sending expected_version, when the committed delivery methods remain eligible and shipping and tax totals stay the same. A paid destination cannot be cleared. Send null to clear an unpaid order's delivery destination.
 *   expected_version?: int, // Order version from the last order read. Required when sending delivery or correcting a paid delivery destination. Optional for other updates; when supplied, the update fails if the order changed.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear external_reference_id.
 *   handover?: OrderHandoverInput|null, // Replaces the carry-out or pickup handover while the order is open and unpaid and no checkout session or delivery selection controls delivery. Cannot be combined with delivery_destination. Send null to clear it. Omit this field to keep the current handover.
 *   internal_note?: string|null, // Internal note about this order, visible only to the merchant. Send null to clear it. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   inventory_routing_source?: InventoryRoutingSourceInput, // Where tracked demand is routed. When no source is stored or sent, Flint uses settings.inventory.default_routing_source, then the active Location in the current environment that has had inventory allocation enabled the longest. If no Location is eligible, send a routing source or configure the merchant default. The order stores the resolved source.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. Send null to clear caller-owned metadata and preserve Flint-managed keys.
 *   requested_tip?: CreateOrderTip|null, // Requested tip to set or replace. Send null to clear the current requested tip. Refused with ACTION_NOT_ALLOWED and reason payment_collected once a payment's capture has set its own tip.
 *   tax?: OrderTaxUpdateInput, // Tax settings for the order.
 * }
 * @phpstan-type CreateAccessLinkParams array{
 * }
 * @phpstan-type ListActivitiesParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   activity_type?: list<'created'|'dispute_opened'|'dispute_closed'|'line_item_added'|'line_item_updated'|'line_item_removed'|'discount_applied'|'discount_removed'|'tax_updated'|'requested_tip_added'|'requested_tip_updated'|'requested_tip_removed'|'charge_added'|'charge_updated'|'charge_removed'|'charge_fulfillment_updated'|'order_edited'|'payment_review_opened'|'payment_review_closed'|'order_updated'|'customer_prices_applied'|'placed_on_account'|'adjustment'|'closed'|'payment'|'payment_failed'|'refund'|'refund_failed'|'checkout_session_created'|'checkout_session_expired'|'checkout_session_invalidated'|'fulfillment_created'|'fulfillment_updated'|'fulfillment_state_changed'>, // Filter by activity type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type ListChargesParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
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
 * @phpstan-type OrderChargeInputAmount array{
 *   amount_money: Money, // Fixed charge amount in the order currency. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 *   calculation_basis?: 'subtotal_pre_discount'|'subtotal_post_discount', // The amount a percent charge is calculated from.
 *   calculation_type: 'amount', // Selects a fixed amount or percentage calculation.
 *   description?: string, // Optional description of the charge.
 *   fulfillment_id?: string, // ID of the fulfillment this charge belongs to, such as a shipping fee on its shipment.
 *   metadata?: MetadataInput, // Caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 *   name: string, // What the buyer sees for this charge at checkout and on receipts. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   percent?: int|float, // Percentage points of the base `calculation_basis` names, such as `3` for 3%. Fixed charges use `amount_money` instead.
 *   tax?: OrderCalculatedChargeTaxInput, // How tax applies to this charge.
 *   type: 'service_fee'|'delivery_fee'|'shipping_fee'|'handling_fee'|'packaging_fee'|'small_order_fee'|'service_area_fee'|'setup_fee'|'installation_fee'|'cleaning_fee'|'booking_fee'|'reservation_fee'|'ticket_fee'|'fulfillment_fee'|'restocking_fee'|'rush_fee'|'other', // What the charge is for. It classifies the charge in reporting and sets its default tax category.
 * }
 * @phpstan-type OrderChargeInputPercent array{
 *   amount_money?: Money, // Fixed charge amount in the order currency. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 *   calculation_basis?: 'subtotal_pre_discount'|'subtotal_post_discount', // The amount a percent charge is calculated from.
 *   calculation_type: 'percent', // Selects a fixed amount or percentage calculation.
 *   description?: string, // Optional description of the charge.
 *   fulfillment_id?: string, // ID of the fulfillment this charge belongs to, such as a shipping fee on its shipment.
 *   metadata?: MetadataInput, // Caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 *   name: string, // What the buyer sees for this charge at checkout and on receipts. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   percent: int|float, // Percentage points of the base `calculation_basis` names, such as `3` for 3%. Fixed charges use `amount_money` instead.
 *   tax?: OrderCalculatedChargeTaxInput, // How tax applies to this charge.
 *   type: 'service_fee'|'delivery_fee'|'shipping_fee'|'handling_fee'|'packaging_fee'|'small_order_fee'|'service_area_fee'|'setup_fee'|'installation_fee'|'cleaning_fee'|'booking_fee'|'reservation_fee'|'ticket_fee'|'fulfillment_fee'|'restocking_fee'|'rush_fee'|'other', // What the charge is for. It classifies the charge in reporting and sets its default tax category.
 * }
 * @phpstan-type OrderChargeInput OrderChargeInputAmount|OrderChargeInputPercent
 * @phpstan-type AddOrderChargeRequest array{
 *   charge: OrderChargeInput, // The charge to add.
 *   expected_order_version?: int, // Optional order version from the last order read. The mutation fails if the order changed.
 * }
 * @phpstan-type DeleteChargeParams array{
 *   expected_version?: int, // Order version from the last order read. The mutation fails if the order changed.
 * }
 * @phpstan-type UpdateOrderChargeRequest array{
 *   amount_money?: Money, // Replacement fixed charge amount in the order currency. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 *   calculation_basis?: 'subtotal_pre_discount'|'subtotal_post_discount', // The amount a percent charge is calculated from.
 *   description?: string|null, // Send null to clear description.
 *   expected_version?: int, // Optional order version from the last order read. The mutation fails if the order changed.
 *   fulfillment_id?: string|null, // Send null to unlink the fulfillment.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. Send null to clear all metadata.
 *   name?: string, // What the buyer sees for this charge at checkout and on receipts. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   percent?: int|float, // Percentage points of the base `calculation_basis` names, such as `3` for 3%. Fixed charges use `amount_money` instead.
 *   tax?: OrderCalculatedChargeTaxInput, // How tax applies to this charge.
 *   type?: 'service_fee'|'delivery_fee'|'shipping_fee'|'handling_fee'|'packaging_fee'|'small_order_fee'|'service_area_fee'|'setup_fee'|'installation_fee'|'cleaning_fee'|'booking_fee'|'reservation_fee'|'ticket_fee'|'fulfillment_fee'|'restocking_fee'|'rush_fee'|'other', // What the charge is for. It classifies the charge in reporting and sets its default tax category.
 * }
 * @phpstan-type CloseOrderRequest array{
 *   collected_money_behavior?: 'keep', // Send keep to close while keeping collected money. Required when collected money remains refundable to its original tenders, after pending refunds. Closing does not refund money, and the order remains refundable. Accepted when nothing was collected.
 *   expected_version?: int, // Optional order version from the last order read. The mutation fails if the order changed.
 *   reason_message?: string, // Your note explaining why you are closing the order. It is not shown to the buyer.
 * }
 * @phpstan-type ApplyDiscountRequestPromotion array{
 *   expected_version?: int, // Optional order version from the last order read. The mutation fails if the order changed.
 *   loyalty_reward?: LoyaltyRewardRefInput, // A loyalty reward to apply.
 *   manual?: ManualDiscountInput, // A discount you set by hand, with a name and an amount.
 *   promotion: PromotionRefInput, // The promotion to apply.
 * }
 * @phpstan-type ApplyDiscountRequestManual array{
 *   expected_version?: int, // Optional order version from the last order read. The mutation fails if the order changed.
 *   loyalty_reward?: LoyaltyRewardRefInput, // A loyalty reward to apply.
 *   manual: ManualDiscountInput, // A discount you set by hand, with a name and an amount.
 *   promotion?: PromotionRefInput, // The promotion to apply.
 * }
 * @phpstan-type ApplyDiscountRequestLoyaltyReward array{
 *   expected_version?: int, // Optional order version from the last order read. The mutation fails if the order changed.
 *   loyalty_reward: LoyaltyRewardRefInput, // A loyalty reward to apply.
 *   manual?: ManualDiscountInput, // A discount you set by hand, with a name and an amount.
 *   promotion?: PromotionRefInput, // The promotion to apply.
 * }
 * @phpstan-type ApplyDiscountRequest ApplyDiscountRequestPromotion|ApplyDiscountRequestManual|ApplyDiscountRequestLoyaltyReward
 * @phpstan-type RemoveDiscountsRequest array{
 *   deferred_promotion_ids?: list<string>, // IDs from the order's deferred_promotions to remove before payment. May be omitted or empty when order_discount_ids contains an ID.
 *   expected_version?: int, // Optional order version from the last order read. The mutation fails if the order changed.
 *   order_discount_ids?: list<string>, // IDs from the order's discounts to remove. May be omitted or empty when deferred_promotion_ids contains an ID.
 * }
 * @phpstan-type RepriceDiscountsRequest array{
 *   expected_version?: int, // Optional order version from the last order read. The mutation fails if the order changed.
 * }
 * @phpstan-type ListEditsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'pending'|'completed'|'canceled'>, // Exact edit status. Values match any supplied status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 * }
 * @phpstan-type RefundCharge array{
 *   amount_money?: Money, // Amount to refund from this charge. Omit it to refund the charge's full remaining amount.
 *   order_charge_id: string, // ID of the order charge to refund.
 * }
 * @phpstan-type RefundDestinations array{
 *   gift_card_redemption?: 'original'|'new_gift_card', // Where gift card redemption value is refunded. original credits the original gift card; new_gift_card issues new gift cards, including when the original is closed or cannot accept the full credit.
 *   payment_intent?: 'original'|'new_gift_card', // Default destination for every payment intent allocation Flint plans for this refund. original returns value to the payment; new_gift_card issues store credit on new Flint gift cards. Payment intent store credit requires a succeeded USD card, Apple Pay, Google Pay, or Link payment that belongs to an order, with no open inquiry, open chargeback, or lost chargeback. Affirm, ACH debit, other payment options, non-USD payments, and payments without an order return INVALID_REQUEST with a NOT_ALLOWED detail. Inquiries and chargebacks use the dispute refusal for store credit. Gift card redemption destinations are unaffected by the payment restrictions.
 * }
 * @phpstan-type OrderEditRemovalInput array{
 *   order_line_item_id: string, // An existing line on this order.
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported. Whole line units to remove, including all components of a bundle unit.
 * }
 * @phpstan-type CreateOrderEditRequest array{
 *   add_line_items?: list<CreateOrderLineItemInput>, // Lines to add after removals, in the same shape as POST /v1/orders/{order_id}/line-items. Only variant, bundle, and custom lines with a delivery requirement can be added. Added lines are priced and taxed as usual, without promotions, and do not join the order's delivery selection.
 *   balance_due_behavior?: 'refuse'|'collect', // What happens when the added items cost more than the removed value and released charges. refuse returns 409 LIMIT_EXCEEDED and changes nothing. collect creates the edit as pending and a payment intent for the balance; the edit is applied when that payment succeeds.
 *   charge_refunds?: list<RefundCharge>, // Charges to release. Released value pays for added lines first and the rest is refunded. Omitting amount_money releases the charge's remaining refundable amount.
 *   destinations?: RefundDestinations, // Refund destinations, with the same defaults as POST /v1/refunds.
 *   expected_amount_due_money?: Money, // The balance you showed the buyer, usually the preview's amount_due_money. If the edit would freeze a different balance, the request returns 409 VERSION_CONFLICT and changes nothing.
 *   expected_order_version: int, // The order.version the edit draft was based on. On VERSION_CONFLICT, keep the draft, fetch the order, preview again, and check whether the original edit took effect. Commit the revised draft with the current expected_order_version only if every attempt returned error.outcome not_applied or you have confirmed the original edit cannot take effect.
 *   note?: string, // Internal merchant note. Omitted from buyer and webhook payloads and refund messages.
 *   reason?: 'duplicate'|'fraudulent'|'requested_by_customer'|'defective_product'|'wrong_item_shipped'|'never_received'|'not_as_described'|'arrived_too_late'|'customer_changed_mind'|'better_price_found'|'accidental_order'|'other'|'out_of_stock', // Reason for the edit and any refund it creates.
 *   remove_line_items?: list<OrderEditRemovalInput>, // Whole units to remove. Use unassigned units or units in pending fulfillments with no active shipment. Each line appears once. Original quantities and pricing stay unchanged. Send remove_line_items, add_line_items, or both.
 * }
 * @phpstan-type CancelOrderEditRequest array{
 *   expected_version?: int, // The order edit version to cancel. A mismatch returns VERSION_CONFLICT before changes.
 * }
 * @phpstan-type RetryOrderEditRefundRequest array{
 *   destinations?: RefundDestinations, // Refund destinations, with the same shape as on create. Omit to reuse the destinations frozen on the edit.
 * }
 * @phpstan-type ApplyOrderGiftCardRequest array{
 *   code: string, // The gift card's code. Case, spaces and hyphens are ignored.
 *   expected_version?: int, // Optional order version from the last order read. The mutation fails if the order changed.
 * }|array{
 *   expected_version?: int, // Optional order version from the last order read. The mutation fails if the order changed.
 *   gift_card_id: string, // ID of a card in available_store_credit. Use the headless checkout token for the customer you attached to the order, or the credential issued by checkout email confirmation. Send either this field or code.
 * }
 * @phpstan-type RemoveGiftCardParams array{
 *   expected_version: int, // Order version from the last order read. The mutation fails if the order changed.
 * }
 * @phpstan-type ListLineItemsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type AddLineItemsRequest array{
 *   expected_order_version?: int, // Optional order version from the last order read. The mutation fails if the order changed.
 *   line_items: list<CreateOrderLineItemInput>, // Line items to add to the order.
 * }
 * @phpstan-type DeleteLineItemParams array{
 *   expected_version?: int, // Order version from the last order read. The mutation fails if the order changed.
 * }
 * @phpstan-type GiftCardPurchaseRecipientPatchInput array{
 *   email: string, // Email address the gift card is delivered to. The local part before @ must be at most 64 octets (UTF-8 bytes).
 *   message?: string|null, // Send null to clear it.
 *   name?: string|null, // Send null to clear it. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   send_at?: string|\DateTimeInterface, // Optional send time between now and 90 days from now. Omission requests immediate recipient notification after funding.
 *   sender_name?: string, // Name to show as the sender in the gift card email, when provided.
 * }
 * @phpstan-type OrderCalculatedLineItemTaxInput array{
 *   calculation?: TaxCalculationRequestRequestInput, // The tax you supply for this line item. Used when the order's tax `mode` is `external`.
 *   line_item_tax_category?: 'general'|'physical_goods'|'digital_goods'|'software'|'saas'|'services'|'professional_services'|'food'|'prepared_food'|'clothing'|'medical_goods'|'admission', // Flint line-item tax category.
 *   taxable?: bool, // Whether the line item is subject to tax.
 * }
 * @phpstan-type UpdateLineItemRequest array{
 *   description?: string|null, // Send null to clear description.
 *   expected_ship_date?: string|null, // Expected ship date in YYYY-MM-DD format. Send null to clear it. Omission preserves it. Accepted on paid orders as the only field apart from expected_version. Repeating the current date or clearing an already-null date leaves the order version unchanged.
 *   expected_version?: int, // Order version from the last order read, returned in data.version. Required when any of these fields is present: modifiers, gift_card_recipient, gift_card_face_value_money, subscription, fulfillment.
 *   fulfillment?: LineItemFulfillmentRequestInput, // Replaces the fulfillment requirements for a custom line. The order must be open and unpaid, with no active payment attempt, checkout session, invoice, or delivery selection controlling delivery. The line must have no fulfillment quantities. Send expected_version from the order. Omit this field to keep the current requirements.
 *   gift_card_face_value_money?: Money, // Selects the face value of an unpaid, unfunded gift card line within its frozen offer's custom_amount_bounds and reprices the order. Fixed-denomination offers accept only their current value. Omission preserves the value; null is not allowed. Requires expected_version from the order. Checkout credentials may send this field alone or together with gift_card_recipient. Currency must be USD. Amount must be between 1 and 200000 minor units, inclusive. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 *   gift_card_recipient?: GiftCardPurchaseRecipientPatchInput|null, // Replaces the recipient of an unfunded gift card purchase. Omission preserves it; null clears it. Send expected_version from the order. Send null to clear gift_card_recipient. Requires expected_version.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. Send null to clear all metadata.
 *   modifiers?: list<OrderLineItemModifierRequestInput>, // The line item's modifier selections. Sending the field replaces the current selections, so include every modifier you want to keep. Requires `expected_version`. Flint reprices the line item. Modifiers can't change once the line item has been paid for, and the request returns 409.
 *   name?: string, // Name of the line item. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   product_type?: 'physical'|'service'|'fee'|'digital', // Classification of a custom line for ACH debit: physical, digital, service, or fee. Omit to leave it unclassified; no default is inferred from fulfillment. Null is not accepted. Does not change tax, delivery, or inventory. On an order line PATCH, omission preserves the classification. Catalog lines use their product's type and reject this input.
 *   quantity?: int, // Replacement quantity, from 1 through 9999. The extended line subtotal, including modifiers, must satisfy the order money ceiling.
 *   subscription?: SubscribedLineRequestInput|null, // Selects an active subscription offer and reprices an unpaid line. Null selects a one-time purchase. Omission preserves the selection. Requires expected_version from the order and clears the delivery selection when terms change. Send null to clear subscription. Requires expected_version.
 *   tax?: OrderCalculatedLineItemTaxInput, // Tax settings for the line item.
 *   unit_price_money?: Money, // Price of one unit. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 * }
 * @phpstan-type OrderGiftCardAllocationAcceptance array{
 *   gift_card_money: Money, // Order balance allocated to the selected gift cards. Currency must be USD. Amount must be nonnegative; zero is allowed.
 *   gift_cards: list<array{
 *   amount_money: Money, // Order balance allocated to this gift card. Currency must be USD. Amount must be nonnegative; zero is allowed.
 *   gift_card_id: string, // ID of the gift card the amount is taken from.
 * }>, // The gift cards the allocation draws from, each with the amount it covers. Copy them from the order's `gift_card_estimate`.
 *   order_version: int, // Order version used to calculate this gift card allocation. Read the order again if its version changed.
 *   processor_money: Money, // Order balance remaining for the payment processor. Currency must be USD. Amount must be nonnegative; zero is allowed.
 * }
 * @phpstan-type CheckoutBuyerContactInput array{
 *   email?: string|null, // Email for the buyer, such as buyer@example.com. On checkout session updates, null clears the saved email. The local part before @ must be at most 64 octets (UTF-8 bytes).
 *   phone?: string|null, // Phone for the buyer, in E.164 format, such as +14155551234. On checkout session updates, null clears the saved phone.
 * }
 * @phpstan-type DeliveryAddressInput array{
 *   city?: string, // Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   country?: string, // ISO 3166-1 alpha-2 country code.
 *   line1?: string, // Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   line2?: string, // Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   postal_code?: string, // Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   state?: string, // State, province, or region. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. State conditions read it as a subdivision of the address's country: send its code with or without the country prefix, such as NY or US-NY. In the US and Canada, the English name, such as New York, also matches. US addresses also accept the USPS military codes AA, AE, and AP. If the address country is listed by a state condition but state names no subdivision of that country, the condition cannot be decided: the method or rate is left out as cannot_calculate (invalid_buyer_input).
 * }
 * @phpstan-type OrderPaymentShipDateExpectation array{
 *   expected_ship_date: string, // Ship date shown to the buyer, in YYYY-MM-DD format.
 *   order_line_item_id: string, // ID of an order line with a ship date.
 * }
 * @phpstan-type PaymentSourceCredentialPaymentMethod array{
 *   credential_type: 'payment_method', // Selects the credential supplied for this payment.
 *   customer_presence?: 'present'|'absent', // Whether the customer is present for this payment. Defaults to present. Send absent to charge a saved card while the customer is away, such as for a no-show fee, damages, or a top-up. Flint then sends the charge to the card network as merchant-initiated, using the card's stored credential, so the bank can't ask the customer to authenticate. absent can be sent only with an API key or partner token, and only for a saved card whose usage is off_session; a card the customer saved for checkout only returns 409 ACTION_NOT_ALLOWED with reason payment_method_not_reusable. If the bank still requires authentication, the payment fails with status requires_payment_method and last_payment_error.code authentication_required. Ask the customer to pay while present instead of retrying.
 *   payment_method_id: string, // A payment method saved in Flint for the customer making this payment.
 * }
 * @phpstan-type PaymentSourceCredentialStripeConfirmationToken array{
 *   credential_type: 'stripe_confirmation_token', // Selects the credential supplied for this payment.
 *   stripe: array{
 *   confirmation_token: string, // A Stripe ConfirmationToken your page created with Stripe.js createConfirmationToken. Use this for cards, wallets, ACH and Affirm collected in the browser.
 * }, // Stripe credential collected for this payment.
 * }
 * @phpstan-type PaymentSourceCredentialStripePaymentMethod array{
 *   credential_type: 'stripe_payment_method', // Selects the credential supplied for this payment.
 *   stripe: array{
 *   payment_method: string, // A Stripe PaymentMethod your app created with createPaymentMethod. For sandbox payments, see the supported test payment methods in the [testing guide](/docs/guides/testing).
 * }, // Stripe credential collected for this payment.
 * }
 * @phpstan-type ReaderPaymentSourceTip array{
 *   enabled: bool, // Show the smart reader's tip screen before the card. Not accepted on Tap to Pay readers, on an order with a requested tip, or on a payment that already carries a tip.
 * }
 * @phpstan-type PaymentSourceCredentialReader array{
 *   credential_type: 'reader', // Selects the credential supplied for this payment.
 *   reader_id: string, // Active reader in this merchant and environment. Requires payments.readers.write in addition to this operation's scopes.
 *   tip?: ReaderPaymentSourceTip, // Optional tip collection on a supported smart reader.
 * }
 * @phpstan-type PaymentSourceCredential PaymentSourceCredentialPaymentMethod|PaymentSourceCredentialStripeConfirmationToken|PaymentSourceCredentialStripePaymentMethod|PaymentSourceCredentialReader
 * @phpstan-type PlatformFeeInput array{
 *   amount_money: Money, // The fee, at least 1 minor unit, in the payment's currency. A fixed amount: compute any percentage yourself. Omit platform_fee when creating a payment without a fee.
 * }
 * @phpstan-type PaymentSplitInput array{
 *   amount_money: Money, // Seller's share above zero, in the payment's currency.
 *   description?: string, // Description shown to the seller, 1 to 500 characters.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system. Shown to the seller. Exact, case-sensitive matching. Must contain 1 to 255 characters (Unicode code points).
 *   partner_app_install_id: string, // Seller install of the collecting merchant's partner app. At most one split per install.
 * }
 * @phpstan-type PayOrderRequestPay array{
 *   accepted_gift_card_allocation?: OrderGiftCardAllocationAcceptance, // The gift card allocation to apply to this payment. Send `order_version`, `gift_cards`, `gift_card_money`, and `processor_money` as they appear in the order's current `gift_card_estimate`.
 *   action: 'pay', // Pay the order's outstanding balance with a payment source you send. Flint creates the payment for you.
 *   buyer_contact?: CheckoutBuyerContactInput, // Buyer email and phone recorded on the order. A checkout session payment uses the session's saved contact for omitted fields. Email and phone cannot be null.
 *   buyer_ip_address?: string, // The buyer's IP address, for risk screening, when your server pays on the buyer's behalf. Write-only.
 *   client_action_type?: 'url'|'stripe', // How to complete the authentication step. Flint's API returns a Stripe client secret only for client_action_type stripe. A url action opens in a redirect, popup, or iframe; Stripe's authentication page receives what it needs to run the challenge, including the client secret for hosted 3DS2. If a payment is confirmed with a payment method Flint didn't approve, Flint doesn't count the charge, returns it to the buyer, and the payment intent ends canceled with cancellation_reason payment_returned. The Stripe secret can also confirm the payment with another card, so use it only with handleNextAction. Reader credentials do not support url; omit client_action_type or send stripe for reader payments. Defaults to url for a new confirmation; omission on a continuation keeps the existing type.
 *   expected_checkout_buyer_inputs?: array{
 *   company_name?: string, // The company name the buyer saw. Omit when it was blank or the field was not shown.
 *   custom_field_values?: array<string, string>, // Answers by question key. Omit blank answers. Send true or false as a string for each checkbox, including unchecked ones.
 *   marketing_opt_in?: array{
 *   accepted: bool, // Whether the buyer selected the marketing opt-in checkbox.
 *   consent_text: string, // The exact consent wording shown to the buyer.
 * }, // The wording shown and the choice the buyer made. Omit if the checkbox was not shown.
 * }, // The answers and choices the buyer reviewed. Send with the checkout session's own credential. If they differ from the saved checkout details, payment does not start and Flint returns VERSION_CONFLICT.
 *   expected_delivery?: array{
 *   address?: DeliveryAddressInput, // Destination address the buyer reviewed. Omit for pickup.
 * }, // The delivery address the buyer reviewed. Send an empty object for pickup. Requires expected_version. Payment does not start if the order is priced for a different address.
 *   expected_outstanding_money?: Money, // The amount the buyer approved for this payment. For a new invoice checkout payment, use payment_collection.stripe.elements.amount_money from the order read plus gift_card_estimate.gift_card_money if the buyer approved that allocation. When approved gift cards cover the whole collection, use gift_card_estimate.gift_card_money alone. Required with checkout credentials, and with an API key or partner token when the order has an open checkout session. Optional otherwise. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 *   expected_ship_dates?: list<OrderPaymentShipDateExpectation>, // Ship dates the buyer reviewed on the order. Send at most one entry per line. Flint checks only the listed lines and returns 409 VERSION_CONFLICT before starting payment if any of their dates moved to a later calendar day. A line that is absent from the order or has no ship date returns 400 INVALID_REQUEST. Read the order again and show the new date. Replace the payment request only after the buyer approves the date and every attempt returned error.outcome not_applied. Otherwise recover the original payment first.
 *   expected_version?: int, // Version from the order you reviewed. Required when you send expected_delivery. A mismatch returns VERSION_CONFLICT, even when the outstanding amount is unchanged. Starting a payment advances the order's version. After a declined or failed attempt, use the order returned in the pay response or read the order again before retrying. When accepted_gift_card_allocation is sent, its order_version must match this value.
 *   payment_return_url?: string, // Where Flint sends the buyer after a redirect or authentication step, adding only payment_intent_id for a payment, or payment_method_id for a setup. The completion message uses type flint.payment_action.completed and exactly that one subject key. Without it, the step ends on a Flint page that tells the parent or opener the step completed. Accepts an absolute HTTPS URL or an app return URL with a custom scheme other than http, javascript, data, file, blob, or about. Cannot contain credentials, a query, or a fragment. Query strings are deliberately excluded so credentials and provider state cannot cross Flint's payment relay. Put merchant identifiers in the URL path, such as https://shop.example/return/sub_123. Test mode also accepts HTTP loopback URLs. With a checkout credential on order pay, omit payment_return_url; checkout sessions use their own configured return URL.
 *   payment_source?: PaymentSourceCredential, // A saved card on a checkout whose customer came from a code requires a code confirmed with this credential in the last 15 minutes when the order ships to a new address. Otherwise pay returns 409 ACTION_NOT_ALLOWED with reason verification_required and a next action to request purpose pay_to_new_address. Known addresses are saved addresses or destinations of earlier paid orders for this customer at this business; for a Flint wallet card, wallet addresses count too. Pickup and orders that ship nothing never require it. A merchant-named customer, typed card, Apple Pay, and Google Pay are unaffected.
 *   platform_fee?: PlatformFeeInput, // A platform fee your partner app charges on the processor payment pay creates, checked against what that payment collects after gift cards. A pay that gift cards or a zero balance settle creates no processor payment and charges no fee. Only a partner app install token can send it; from any other credential it is INVALID_REQUEST with NOT_ALLOWED on platform_fee. A subscription_plan checkout session, or an order whose payment starts or renews a subscription, refuses it with INVALID_REQUEST and NOT_ALLOWED on platform_fee, because Flint's billing creates the renewals. Set platform_fee_rule on the subscription or its checkout session. amount_money.amount must be at least 1 minor unit; otherwise INVALID_REQUEST with INVALID_VALUE on platform_fee.amount_money.amount. Omit platform_fee to charge no fee. The fee must be in the payment's currency, at most the platform fee cap the merchant approved for this amount, and below the amount; otherwise INVALID_REQUEST with INVALID_VALUE on platform_fee.amount_money, with maximum_money when the cap or the amount bounds it. Without an approved cap in this currency it is ACTION_NOT_ALLOWED with reason platform_fee_consent_required. In live mode the partner app's platform_fees capability must be active; otherwise ACTION_NOT_ALLOWED with capability platform_fees and the reason the app's platform status gives. Test mode never checks the capability. Flint lowers the fee, or cancels it, when the cap or Flint's own fees leave less at confirm or capture, so the payment never fails because of it. Part of the request fingerprint. See [Platform fees](/docs/guides/platform-fees).
 *   save_payment_method?: bool, // Saves the card this payment collects. The credential determines how it is saved. With an API key, partner token, or Dashboard session, saves the card for the order's customer with usage off_session, so you can charge it later without the buyer. Send true only when the buyer agreed to that on your page. Requires customer_id on the order and exactly one newly collected card, Apple Pay, or Google Pay credential: payment_source.stripe.confirmation_token created with setup_future_usage off_session, or payment_source.stripe.payment_method (credential_type stripe_payment_method). For confirm_payment_intents, send the credential in payment_intents[i].payment_source.stripe.confirmation_token or payment_intents[i].payment_source.stripe.payment_method. Other selected payments may use saved payment methods. API keys and partner tokens also need payments.payment_methods.write. Flint saves the card once the payment is approved, including an authorization awaiting capture, sends payment_method.activated, and sets payment_source.card.payment_method_id on the payment intent. If the bank asks the buyer to authenticate, that one authentication also covers the saved card. A resume keeps the choice the attempt started with. With the checkout session's own credential, records the buyer's choice to save the card they typed for faster checkout at this merchant. Send true only from the checkout session's own credential, when the session's can_save_payment_method is true, for one newly collected card sent as payment_source.stripe.confirmation_token, or payment_intents[i].payment_source.stripe.confirmation_token for a selected payment, created with setup_future_usage on_session. The card is saved with usage on_session once the payment succeeds, for the customer the checkout acts for: the customer the merchant created the session for, or the customer whose email the buyer confirmed in it. When save_payment_method_requires_verification is true, buyer_contact.email is required. The card is kept pending for the customer with that email, creating one if needed, and opens nothing until confirmed on the receipt within 24 hours. Without save_payment_method_phone, payment_method_save.email_confirmation_required is true and an emailed code confirms the save with purpose confirm_saved_payment_method and channel email. The code goes only to the email given with the payment. Subscription signup and setup still require email verification before collection when the email belongs to an existing customer. A checkout the buyer bound by a texted code saves the card with that number. A checkout whose buyer confirmed the customer's email can also send save_payment_method_phone, to save the card with a number the buyer confirms by text after paying. A checkout can send the buyer's choice with every payment button: Apple Pay, Google Pay, a bank account, or Affirm, in payment_source.stripe.confirmation_token created with no setup_future_usage, pays without the save, and the payment attempt's payment_method_save reports not_saved with reason payment_method_not_saveable. The session's save_payment_method_types lists what is saved. Send false or omit it when the buyer does not choose to save; payment_source.stripe.confirmation_token must then have no setup_future_usage, except for a subscription signup.
 *   save_payment_method_consent_text?: string, // The wording the buyer agreed to when saving this card. Send only when save_payment_method is true, using an API key or partner token with payments.payment_methods.write, or a Dashboard session. Flint trims surrounding whitespace and stores the remaining text exactly. The trimmed wording must contain 1 to 1,000 characters and cannot contain a null character. Checkout supplies its own wording and cannot send this field.
 *   save_payment_method_phone?: string, // A US or Canadian mobile phone number in E.164 format, such as +14155552671, that confirms a card saved while the checkout acts for no customer, or for the customer whose email the buyer confirmed in it. Send it with save_payment_method: true only from the checkout session's own credential, when the session's can_save_payment_method_with_phone is true. The card is kept for the customer the checkout acts for, or else the merchant's customer with the buyer's email, once the payment succeeds, or once it is approved when the merchant captures later, but works for nothing until the buyer confirms it within 24 hours, with a code texted to this number or, when the customer's email is the email of the payment, emailed there instead: request the code with POST /v1/checkout-sessions/{checkout_session_id}/customer-verifications and purpose confirm_saved_payment_method, and read payment_method_save on the checkout session. A card saved with the number makes it the customer's saved number, and the cards saved with the number it replaces are removed. A card not confirmed in time is not saved.
 *   splits?: list<PaymentSplitInput>, // Divide this payment's funds between the collecting merchant and sellers; this is separate from split tender, where a buyer uses several payment methods. Only the collecting merchant's own credentials can send splits. Each install must belong to the same app owned by the collecting merchant, with the seller's approval in this mode and readiness to receive payouts. Test mode needs no platform review; live mode requires the app's active payment_splits capability and Flint support for the collecting account. Can't be combined with platform_fee or saved payment credentials. The total must fit after the largest Flint fee for the offered payment options, leaving one minor unit for the collecting merchant; otherwise INVALID_REQUEST with INVALID_VALUE on splits and maximum_money. Fixed after create, except capture's final amounts. Part of the idempotency fingerprint. On pay, the total must fit the processor payment after gift cards. A payment funded entirely by gift cards can't have splits.
 * }
 * @phpstan-type OrderPaymentIntentSelection array{
 *   payment_intent_id: string, // Payment intent to confirm.
 *   payment_source?: PaymentSourceCredential, // Credential to confirm this payment intent. Omit it to use the source already attached.
 * }
 * @phpstan-type PayOrderRequestConfirmPaymentIntents array{
 *   accepted_gift_card_allocation?: OrderGiftCardAllocationAcceptance, // The gift card allocation to apply to this payment. Send `order_version`, `gift_cards`, `gift_card_money`, and `processor_money` as they appear in the order's current `gift_card_estimate`.
 *   action: 'confirm_payment_intents', // Confirm payment intents you already created for the order.
 *   buyer_contact?: CheckoutBuyerContactInput, // Buyer email and phone recorded on the order. A checkout session payment uses the session's saved contact for omitted fields. Email and phone cannot be null.
 *   client_action_type?: 'url'|'stripe', // How to complete the authentication step. Flint's API returns a Stripe client secret only for client_action_type stripe. A url action opens in a redirect, popup, or iframe; Stripe's authentication page receives what it needs to run the challenge, including the client secret for hosted 3DS2. If a payment is confirmed with a payment method Flint didn't approve, Flint doesn't count the charge, returns it to the buyer, and the payment intent ends canceled with cancellation_reason payment_returned. The Stripe secret can also confirm the payment with another card, so use it only with handleNextAction. Reader credentials do not support url; omit client_action_type or send stripe for reader payments. Defaults to url for a new confirmation; omission on a continuation keeps the existing type.
 *   completion_behavior?: 'complete_order'|'partial_payment', // What happens when the selected payment intents don't cover the balance. Defaults to complete_order.
 *   expected_checkout_buyer_inputs?: array{
 *   company_name?: string, // The company name the buyer saw. Omit when it was blank or the field was not shown.
 *   custom_field_values?: array<string, string>, // Answers by question key. Omit blank answers. Send true or false as a string for each checkbox, including unchecked ones.
 *   marketing_opt_in?: array{
 *   accepted: bool, // Whether the buyer selected the marketing opt-in checkbox.
 *   consent_text: string, // The exact consent wording shown to the buyer.
 * }, // The wording shown and the choice the buyer made. Omit if the checkbox was not shown.
 * }, // The answers and choices the buyer reviewed. Send with the checkout session's own credential. If they differ from the saved checkout details, payment does not start and Flint returns VERSION_CONFLICT.
 *   expected_delivery?: array{
 *   address?: DeliveryAddressInput, // Destination address the buyer reviewed. Omit for pickup.
 * }, // The delivery address the buyer reviewed. Send an empty object for pickup. Requires expected_version. Payment does not start if the order is priced for a different address.
 *   expected_outstanding_money?: Money, // The amount the buyer approved for this payment. For a new invoice checkout payment, use payment_collection.stripe.elements.amount_money from the order read plus gift_card_estimate.gift_card_money if the buyer approved that allocation. When approved gift cards cover the whole collection, use gift_card_estimate.gift_card_money alone. Required with checkout credentials, and with an API key or partner token when the order has an open checkout session. Optional otherwise. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 *   expected_ship_dates?: list<OrderPaymentShipDateExpectation>, // Ship dates the buyer reviewed on the order. Send at most one entry per line. Flint checks only the listed lines and returns 409 VERSION_CONFLICT before starting payment if any of their dates moved to a later calendar day. A line that is absent from the order or has no ship date returns 400 INVALID_REQUEST. Read the order again and show the new date. Replace the payment request only after the buyer approves the date and every attempt returned error.outcome not_applied. Otherwise recover the original payment first.
 *   expected_version?: int, // Version from the order you reviewed. Required when you send expected_delivery. A mismatch returns VERSION_CONFLICT, even when the outstanding amount is unchanged. Starting a payment advances the order's version. After a declined or failed attempt, use the order returned in the pay response or read the order again before retrying. When accepted_gift_card_allocation is sent, its order_version must match this value.
 *   payment_intents: list<OrderPaymentIntentSelection>, // The payment intents to confirm, each with the credential to use. Send at least one. With a reader credential, send only one payment intent.
 *   payment_return_url?: string, // Where Flint sends the buyer after a redirect or authentication step, adding only payment_intent_id for a payment, or payment_method_id for a setup. The completion message uses type flint.payment_action.completed and exactly that one subject key. Without it, the step ends on a Flint page that tells the parent or opener the step completed. Accepts an absolute HTTPS URL or an app return URL with a custom scheme other than http, javascript, data, file, blob, or about. Cannot contain credentials, a query, or a fragment. Query strings are deliberately excluded so credentials and provider state cannot cross Flint's payment relay. Put merchant identifiers in the URL path, such as https://shop.example/return/sub_123. Test mode also accepts HTTP loopback URLs. With a checkout credential on order pay, omit payment_return_url; checkout sessions use their own configured return URL.
 *   save_payment_method?: bool, // Saves the card this payment collects. The credential determines how it is saved. With an API key, partner token, or Dashboard session, saves the card for the order's customer with usage off_session, so you can charge it later without the buyer. Send true only when the buyer agreed to that on your page. Requires customer_id on the order and exactly one newly collected card, Apple Pay, or Google Pay credential: payment_source.stripe.confirmation_token created with setup_future_usage off_session, or payment_source.stripe.payment_method (credential_type stripe_payment_method). For confirm_payment_intents, send the credential in payment_intents[i].payment_source.stripe.confirmation_token or payment_intents[i].payment_source.stripe.payment_method. Other selected payments may use saved payment methods. API keys and partner tokens also need payments.payment_methods.write. Flint saves the card once the payment is approved, including an authorization awaiting capture, sends payment_method.activated, and sets payment_source.card.payment_method_id on the payment intent. If the bank asks the buyer to authenticate, that one authentication also covers the saved card. A resume keeps the choice the attempt started with. With the checkout session's own credential, records the buyer's choice to save the card they typed for faster checkout at this merchant. Send true only from the checkout session's own credential, when the session's can_save_payment_method is true, for one newly collected card sent as payment_source.stripe.confirmation_token, or payment_intents[i].payment_source.stripe.confirmation_token for a selected payment, created with setup_future_usage on_session. The card is saved with usage on_session once the payment succeeds, for the customer the checkout acts for: the customer the merchant created the session for, or the customer whose email the buyer confirmed in it. When save_payment_method_requires_verification is true, buyer_contact.email is required. The card is kept pending for the customer with that email, creating one if needed, and opens nothing until confirmed on the receipt within 24 hours. Without save_payment_method_phone, payment_method_save.email_confirmation_required is true and an emailed code confirms the save with purpose confirm_saved_payment_method and channel email. The code goes only to the email given with the payment. Subscription signup and setup still require email verification before collection when the email belongs to an existing customer. A checkout the buyer bound by a texted code saves the card with that number. A checkout whose buyer confirmed the customer's email can also send save_payment_method_phone, to save the card with a number the buyer confirms by text after paying. A checkout can send the buyer's choice with every payment button: Apple Pay, Google Pay, a bank account, or Affirm, in payment_source.stripe.confirmation_token created with no setup_future_usage, pays without the save, and the payment attempt's payment_method_save reports not_saved with reason payment_method_not_saveable. The session's save_payment_method_types lists what is saved. Send false or omit it when the buyer does not choose to save; payment_source.stripe.confirmation_token must then have no setup_future_usage, except for a subscription signup.
 *   save_payment_method_consent_text?: string, // The wording the buyer agreed to when saving this card. Send only when save_payment_method is true, using an API key or partner token with payments.payment_methods.write, or a Dashboard session. Flint trims surrounding whitespace and stores the remaining text exactly. The trimmed wording must contain 1 to 1,000 characters and cannot contain a null character. Checkout supplies its own wording and cannot send this field.
 *   save_payment_method_phone?: string, // A US or Canadian mobile phone number in E.164 format, such as +14155552671, that confirms a card saved while the checkout acts for no customer, or for the customer whose email the buyer confirmed in it. Send it with save_payment_method: true only from the checkout session's own credential, when the session's can_save_payment_method_with_phone is true. The card is kept for the customer the checkout acts for, or else the merchant's customer with the buyer's email, once the payment succeeds, or once it is approved when the merchant captures later, but works for nothing until the buyer confirms it within 24 hours, with a code texted to this number or, when the customer's email is the email of the payment, emailed there instead: request the code with POST /v1/checkout-sessions/{checkout_session_id}/customer-verifications and purpose confirm_saved_payment_method, and read payment_method_save on the checkout session. A card saved with the number makes it the customer's saved number, and the cards saved with the number it replaces are removed. A card not confirmed in time is not saved.
 * }
 * @phpstan-type PayOrderRequestSetup array{
 *   action: 'setup', // Save a payment method on an order with no balance, without charging it. Send setup_payment_source to start; omit it to continue the same setup attempt after the buyer finishes its pending action.
 *   buyer_contact?: CheckoutBuyerContactInput, // Buyer email and phone recorded on the order. A checkout session payment uses the session's saved contact for omitted fields. Email and phone cannot be null.
 *   buyer_ip_address?: string, // The buyer's IP address for card-attempt limits. Send it with an API key or partner token when your server starts card setup on the buyer's behalf.
 *   client_action_type?: 'url'|'stripe', // How to complete the authentication step. Flint's API returns a Stripe client secret only for client_action_type stripe. A url action opens in a redirect, popup, or iframe; Stripe's authentication page receives what it needs to run the challenge, including the client secret for hosted 3DS2. If a payment is confirmed with a payment method Flint didn't approve, Flint doesn't count the charge, returns it to the buyer, and the payment intent ends canceled with cancellation_reason payment_returned. The Stripe secret can also confirm the payment with another card, so use it only with handleNextAction. Reader credentials do not support url; omit client_action_type or send stripe for reader payments. Defaults to url for a new confirmation; omission on a continuation keeps the existing type.
 *   expected_checkout_buyer_inputs?: array{
 *   company_name?: string, // The company name the buyer saw. Omit when it was blank or the field was not shown.
 *   custom_field_values?: array<string, string>, // Answers by question key. Omit blank answers. Send true or false as a string for each checkbox, including unchecked ones.
 *   marketing_opt_in?: array{
 *   accepted: bool, // Whether the buyer selected the marketing opt-in checkbox.
 *   consent_text: string, // The exact consent wording shown to the buyer.
 * }, // The wording shown and the choice the buyer made. Omit if the checkbox was not shown.
 * }, // The answers and choices the buyer reviewed. Send with the checkout session's own credential. If they differ from the saved checkout details, payment does not start and Flint returns VERSION_CONFLICT.
 *   expected_delivery?: array{
 *   address?: DeliveryAddressInput, // Destination address the buyer reviewed. Omit for pickup.
 * }, // The delivery address the buyer reviewed. Send an empty object for pickup. Requires expected_version. Payment does not start if the order is priced for a different address.
 *   expected_outstanding_money?: Money, // The amount the buyer approved for this payment. For a new invoice checkout payment, use payment_collection.stripe.elements.amount_money from the order read plus gift_card_estimate.gift_card_money if the buyer approved that allocation. When approved gift cards cover the whole collection, use gift_card_estimate.gift_card_money alone. Required with checkout credentials, and with an API key or partner token when the order has an open checkout session. Optional otherwise. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 *   expected_ship_dates?: list<OrderPaymentShipDateExpectation>, // Ship dates the buyer reviewed on the order. Send at most one entry per line. Flint checks only the listed lines and returns 409 VERSION_CONFLICT before starting payment if any of their dates moved to a later calendar day. A line that is absent from the order or has no ship date returns 400 INVALID_REQUEST. Read the order again and show the new date. Replace the payment request only after the buyer approves the date and every attempt returned error.outcome not_applied. Otherwise recover the original payment first.
 *   expected_version?: int, // Version from the order you reviewed. Required when you send expected_delivery. A mismatch returns VERSION_CONFLICT, even when the outstanding amount is unchanged. Starting a payment advances the order's version. After a declined or failed attempt, use the order returned in the pay response or read the order again before retrying. When accepted_gift_card_allocation is sent, its order_version must match this value.
 *   payment_return_url?: string, // Where Flint sends the buyer after a redirect or authentication step, adding only payment_intent_id for a payment, or payment_method_id for a setup. The completion message uses type flint.payment_action.completed and exactly that one subject key. Without it, the step ends on a Flint page that tells the parent or opener the step completed. Accepts an absolute HTTPS URL or an app return URL with a custom scheme other than http, javascript, data, file, blob, or about. Cannot contain credentials, a query, or a fragment. Query strings are deliberately excluded so credentials and provider state cannot cross Flint's payment relay. Put merchant identifiers in the URL path, such as https://shop.example/return/sub_123. Test mode also accepts HTTP loopback URLs. With a checkout credential on order pay, omit payment_return_url; checkout sessions use their own configured return URL.
 *   setup_payment_source?: PaymentSourceCredentialStripePaymentMethod, // The credential for the payment method to save. Nothing is charged. Required to start a setup. Omit it only to continue a setup attempt in requires_action with a pending setup step; continuation reuses that attempt. If no setup exists, omission returns 400 INVALID_REQUEST with detail REQUIRED and param setup_payment_source. A terminal or replaced setup returns 409 ACTION_NOT_ALLOWED naming the attempt and its status.
 * }
 * @phpstan-type PayOrderRequestResume array{
 *   action: 'resume', // Continue a payment attempt after the buyer finishes its pending actions.
 *   buyer_contact?: CheckoutBuyerContactInput, // Buyer email and phone recorded on the order. A checkout session payment uses the session's saved contact for omitted fields. Email and phone cannot be null.
 *   client_action_type?: 'url'|'stripe', // How to complete the authentication step. Flint's API returns a Stripe client secret only for client_action_type stripe. A url action opens in a redirect, popup, or iframe; Stripe's authentication page receives what it needs to run the challenge, including the client secret for hosted 3DS2. If a payment is confirmed with a payment method Flint didn't approve, Flint doesn't count the charge, returns it to the buyer, and the payment intent ends canceled with cancellation_reason payment_returned. The Stripe secret can also confirm the payment with another card, so use it only with handleNextAction. Reader credentials do not support url; omit client_action_type or send stripe for reader payments. Defaults to url for a new confirmation; omission on a continuation keeps the existing type.
 *   expected_outstanding_money?: Money, // Optional. When sent, Flint compares it with the amount fixed on the attempt, not the order's current balance.
 *   order_payment_attempt_id: string, // ID of the payment attempt to resume, prefixed `opat_`. Resume it only when its `is_resumable` is true.
 *   payment_return_url?: string, // Where Flint sends the buyer after a redirect or authentication step, adding only payment_intent_id for a payment, or payment_method_id for a setup. The completion message uses type flint.payment_action.completed and exactly that one subject key. Without it, the step ends on a Flint page that tells the parent or opener the step completed. Accepts an absolute HTTPS URL or an app return URL with a custom scheme other than http, javascript, data, file, blob, or about. Cannot contain credentials, a query, or a fragment. Query strings are deliberately excluded so credentials and provider state cannot cross Flint's payment relay. Put merchant identifiers in the URL path, such as https://shop.example/return/sub_123. Test mode also accepts HTTP loopback URLs. With a checkout credential on order pay, omit payment_return_url; checkout sessions use their own configured return URL.
 * }
 * @phpstan-type PayOrderRequest PayOrderRequestPay|PayOrderRequestConfirmPaymentIntents|PayOrderRequestSetup|PayOrderRequestResume
 * @phpstan-type ListPaymentAttemptsParams array{
 *   idempotency_key?: string, // Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is exact and case-sensitive. Returns only resources created in your caller namespace, plus resources created before caller scoping under the original key. Returns current authorized resources, not the recorded response. A pending resource does not prove that the operation succeeded, and an empty list does not prove that it had no effect. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type CancelOrderPaymentAttemptRequest array{
 *   cancellation_reason?: 'requested_by_customer'|'duplicate'|'fraudulent'|'abandoned', // Optional merchant-supplied cancellation reason.
 * }
 * @phpstan-type ResolveOrderInventoryExceptionRequest array{
 *   reason_message?: string, // Your note explaining this action. Leading and trailing whitespace is removed; the remaining note can contain at most 500 characters.
 * }
 * @phpstan-type SendOrderReceiptRequest array{
 *   email?: string, // Receipt email, limited to 254 characters (Unicode code points) after trimming surrounding whitespace. The local part before @ must be at most 64 octets (UTF-8 bytes).
 * }
 */
final class Orders extends \Flint\Core\Service
{
    /**
     * List orders
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\Order>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/orders', [], $params, null);
    }

    /**
     * Create order
     *
     * @param CreateOrderRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Order
    {
        return $this->api->call('POST /v1/orders', [], $params, $idempotencyKey);
    }

    /**
     * Get order
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $orderId, #[\SensitiveParameter] array $params = []): \Flint\Model\OrderRead
    {
        return $this->api->call('GET /v1/orders/{order_id}', [$orderId], $params, null);
    }

    /**
     * Update order
     *
     * @param UpdateOrderRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $orderId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Order
    {
        return $this->api->call('PATCH /v1/orders/{order_id}', [$orderId], $params, $idempotencyKey);
    }

    /**
     * Create an order access link
     *
     * @param CreateAccessLinkParams $params
     * @throws \Flint\FlintException
     */
    public function createAccessLink(string $orderId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\AccessLink
    {
        return $this->api->call('POST /v1/orders/{order_id}/access-links', [$orderId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * List order activities
     *
     * @param ListActivitiesParams $params
     * @return \Flint\Page<\Flint\Model\OrderActivity>
     * @throws \Flint\FlintException
     */
    public function listActivities(string $orderId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/orders/{order_id}/activities', [$orderId], $params, null);
    }

    /**
     * List order charges
     *
     * @param ListChargesParams $params
     * @return \Flint\Page<\Flint\Model\OrderCharge>
     * @throws \Flint\FlintException
     */
    public function listCharges(string $orderId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/orders/{order_id}/charges', [$orderId], $params, null);
    }

    /**
     * Add order charge
     *
     * @param AddOrderChargeRequest $params
     * @throws \Flint\FlintException
     */
    public function createCharge(string $orderId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Order
    {
        return $this->api->call('POST /v1/orders/{order_id}/charges', [$orderId], $params, $idempotencyKey);
    }

    /**
     * Delete order charge
     *
     * @param DeleteChargeParams $params
     * @throws \Flint\FlintException
     */
    public function deleteCharge(string $orderId, string $orderChargeId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Order
    {
        return $this->api->call('DELETE /v1/orders/{order_id}/charges/{order_charge_id}', [$orderId, $orderChargeId], $params, $idempotencyKey);
    }

    /**
     * Update order charge
     *
     * @param UpdateOrderChargeRequest $params
     * @throws \Flint\FlintException
     */
    public function updateCharge(string $orderId, string $orderChargeId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Order
    {
        return $this->api->call('PATCH /v1/orders/{order_id}/charges/{order_charge_id}', [$orderId, $orderChargeId], $params, $idempotencyKey);
    }

    /**
     * Close order
     *
     * @param CloseOrderRequest $params
     * @throws \Flint\FlintException
     */
    public function close(string $orderId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Order
    {
        return $this->api->call('POST /v1/orders/{order_id}/close', [$orderId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Apply discount
     *
     * @param ApplyDiscountRequest $params
     * @throws \Flint\FlintException
     */
    public function applyDiscount(string $orderId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Order
    {
        return $this->api->call('POST /v1/orders/{order_id}/discounts', [$orderId], $params, $idempotencyKey);
    }

    /**
     * Remove discounts
     *
     * @param RemoveDiscountsRequest $params
     * @throws \Flint\FlintException
     */
    public function removeDiscounts(string $orderId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Order
    {
        return $this->api->call('POST /v1/orders/{order_id}/discounts/remove', [$orderId], $params, $idempotencyKey);
    }

    /**
     * Reprice discounts
     *
     * @param RepriceDiscountsRequest $params
     * @throws \Flint\FlintException
     */
    public function repriceDiscounts(string $orderId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Order
    {
        return $this->api->call('POST /v1/orders/{order_id}/discounts/reprice', [$orderId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * List order edits
     *
     * @param ListEditsParams $params
     * @return \Flint\Page<\Flint\Model\OrderEdit>
     * @throws \Flint\FlintException
     */
    public function listEdits(string $orderId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/orders/{order_id}/edits', [$orderId], $params, null);
    }

    /**
     * Create order edit
     *
     * @param CreateOrderEditRequest $params
     * @throws \Flint\FlintException
     */
    public function createEdit(string $orderId, #[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\CreateOrderEditResult
    {
        return $this->api->call('POST /v1/orders/{order_id}/edits', [$orderId], $params, $idempotencyKey);
    }

    /**
     * Get order edit
     *
     * @throws \Flint\FlintException
     */
    public function getEdit(string $orderId, string $orderEditId): \Flint\Model\OrderEdit
    {
        return $this->api->call('GET /v1/orders/{order_id}/edits/{order_edit_id}', [$orderId, $orderEditId], null, null);
    }

    /**
     * Cancel order edit
     *
     * @param CancelOrderEditRequest $params
     * @throws \Flint\FlintException
     */
    public function cancelEdit(string $orderId, string $orderEditId, #[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\CancelOrderEditResult
    {
        return $this->api->call('POST /v1/orders/{order_id}/edits/{order_edit_id}/cancel', [$orderId, $orderEditId], func_num_args() > 2 ? $params : null, $idempotencyKey);
    }

    /**
     * Retry order edit refund
     *
     * @param RetryOrderEditRefundRequest $params
     * @throws \Flint\FlintException
     */
    public function retryEditRefund(string $orderId, string $orderEditId, #[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\RetryOrderEditRefundResult
    {
        return $this->api->call('POST /v1/orders/{order_id}/edits/{order_edit_id}/retry', [$orderId, $orderEditId], func_num_args() > 2 ? $params : null, $idempotencyKey);
    }

    /**
     * Apply a gift card to an order
     *
     * @param ApplyOrderGiftCardRequest $params
     * @throws \Flint\FlintException
     */
    public function applyGiftCard(string $orderId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Order
    {
        return $this->api->call('POST /v1/orders/{order_id}/gift-cards', [$orderId], $params, $idempotencyKey);
    }

    /**
     * Remove a selected gift card
     *
     * @param RemoveGiftCardParams $params
     * @throws \Flint\FlintException
     */
    public function removeGiftCard(string $orderId, string $giftCardId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Order
    {
        return $this->api->call('DELETE /v1/orders/{order_id}/gift-cards/{gift_card_id}', [$orderId, $giftCardId], $params, $idempotencyKey);
    }

    /**
     * List order line items
     *
     * @param ListLineItemsParams $params
     * @return \Flint\Page<\Flint\Model\OrderLineItem>
     * @throws \Flint\FlintException
     */
    public function listLineItems(string $orderId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/orders/{order_id}/line-items', [$orderId], $params, null);
    }

    /**
     * Add line items
     *
     * @param AddLineItemsRequest $params
     * @throws \Flint\FlintException
     */
    public function createLineItems(string $orderId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Order
    {
        return $this->api->call('POST /v1/orders/{order_id}/line-items', [$orderId], $params, $idempotencyKey);
    }

    /**
     * Delete line item
     *
     * @param DeleteLineItemParams $params
     * @throws \Flint\FlintException
     */
    public function deleteLineItem(string $orderId, string $orderLineItemId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Order
    {
        return $this->api->call('DELETE /v1/orders/{order_id}/line-items/{order_line_item_id}', [$orderId, $orderLineItemId], $params, $idempotencyKey);
    }

    /**
     * Update line item
     *
     * @param UpdateLineItemRequest $params
     * @throws \Flint\FlintException
     */
    public function updateLineItem(string $orderId, string $orderLineItemId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Order
    {
        return $this->api->call('PATCH /v1/orders/{order_id}/line-items/{order_line_item_id}', [$orderId, $orderLineItemId], $params, $idempotencyKey);
    }

    /**
     * Pay order
     *
     * @param PayOrderRequest $params
     * @throws \Flint\FlintException
     */
    public function pay(string $orderId, #[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\PayOrderResult
    {
        return $this->api->call('POST /v1/orders/{order_id}/pay', [$orderId], $params, $idempotencyKey);
    }

    /**
     * List order payment attempts
     *
     * @param ListPaymentAttemptsParams $params
     * @return \Flint\Page<\Flint\Model\OrderPaymentAttempt>
     * @throws \Flint\FlintException
     */
    public function listPaymentAttempts(string $orderId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/orders/{order_id}/payment-attempts', [$orderId], $params, null);
    }

    /**
     * Get order payment attempt
     *
     * @throws \Flint\FlintException
     */
    public function getPaymentAttempt(string $orderId, string $orderPaymentAttemptId): \Flint\Model\OrderPaymentAttempt
    {
        return $this->api->call('GET /v1/orders/{order_id}/payment-attempts/{order_payment_attempt_id}', [$orderId, $orderPaymentAttemptId], null, null);
    }

    /**
     * Cancel order payment attempt
     *
     * @param CancelOrderPaymentAttemptRequest $params
     * @throws \Flint\FlintException
     */
    public function cancelPaymentAttempt(string $orderId, string $orderPaymentAttemptId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\CancelOrderPaymentAttemptResult
    {
        return $this->api->call('POST /v1/orders/{order_id}/payment-attempts/{order_payment_attempt_id}/cancel', [$orderId, $orderPaymentAttemptId], func_num_args() > 2 ? $params : null, $idempotencyKey);
    }

    /**
     * Download order receipt PDF
     *
     * @throws \Flint\FlintException
     */
    public function getReceiptPDF(string $orderId): \Flint\Download
    {
        return $this->api->call('GET /v1/orders/{order_id}/receipt-pdf', [$orderId], null, null);
    }

    /**
     * Resolve order inventory exception
     *
     * @param ResolveOrderInventoryExceptionRequest $params
     * @throws \Flint\FlintException
     */
    public function resolveInventoryException(string $orderId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Order
    {
        return $this->api->call('POST /v1/orders/{order_id}/resolve-inventory-exception', [$orderId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Send an order receipt
     *
     * @param SendOrderReceiptRequest $params
     * @throws \Flint\FlintException
     */
    public function sendReceipt(string $orderId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Order
    {
        return $this->api->call('POST /v1/orders/{order_id}/send-receipt', [$orderId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }
}

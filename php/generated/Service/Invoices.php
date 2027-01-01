<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'draft'|'open'|'partially_paid'|'paid'|'voided'|'uncollectible'|'credited'>, // Filter by invoice status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   idempotency_key?: string, // Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is exact and case-sensitive. Returns only resources created in your caller namespace, plus resources created before caller scoping under the original key. Returns current authorized resources, not the recorded response. A pending resource does not prove that the operation succeeded, and an empty list does not prove that it had no effect. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown.
 *   customer_id?: string, // Filter by Flint customer ID.
 *   order_id?: string, // Filter by Flint order ID.
 *   subscription_id?: string, // Exact-match filter on the backing order subscription ID.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   invoice_number?: string, // Exact, byte-sensitive whole invoice number. Preserves casing, accents, and whitespace; drafts without a number do not match.
 *   collection_mode?: list<'buyer_initiated'|'automatic'|'external'>, // Filter by the effective collection mode. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   issued_after?: string|\DateTimeInterface, // Inclusive lower bound on issued_at.
 *   issued_before?: string|\DateTimeInterface, // Exclusive upper bound on issued_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   due_date_from?: string, // Inclusive lower bound on due_date, in YYYY-MM-DD format. Compares each invoice calendar date in its timezone (UTC when absent).
 *   due_date_to?: string, // Exclusive upper bound on due_date, in YYYY-MM-DD format. Compares each invoice calendar date in its timezone (UTC when absent).
 *   is_overdue?: bool, // Filter by whether an open or partially_paid invoice has an outstanding balance after its due date ends in its timezone (UTC when absent). With a schedule, matches when any entry is overdue.
 *   has_outstanding_balance?: bool, // Filter by whether settlement_amounts.outstanding_money is greater than zero.
 *   sort_by?: 'created_at'|'updated_at'|'due_date'|'invoice_number'|'settlement_amounts.outstanding_money', // Field to sort by. Defaults to created_at; ties are broken by invoice_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   query?: string, // Search across invoice_id, invoice_number, external_reference_id, recipient_email, reference, po_number, and the customer name and email on the invoice. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as inv_01.
 *   expand?: list<'customer'|'order'>, // Include related objects in the response. Supported expansions: customer, order. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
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
 * @phpstan-type CreateInvoiceIssueRequest array{
 *   delivery_mode?: 'merchant_default'|'email'|'caller_managed', // How the invoice reaches its recipient. Omit it to use merchant_default.
 * }
 * @phpstan-type MetadataInput array<string, string>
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
 * @phpstan-type PlatformFeeRuleInput array{
 *   fixed_fee_money?: Money, // The fixed amount per payment.
 *   maximum_fee_money?: Money, // The maximum fee per payment, at least the fixed amount.
 *   percent: int|float, // Percent of the amount collected. Zero requires fixed_fee_money.
 * }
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
 * @phpstan-type InvoiceOrderDiscount CreateOrderDiscountPromotion|CreateOrderDiscountManual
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
 * @phpstan-type CreateInvoiceQuickPayRequest array{
 *   buyer_note?: string, // A note to the buyer on the backing order, captured in snapshot.buyer_note. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   customer_id?: string, // The customer to bill. The invoice shows their name and billing details, and GET /v1/invoices?customer_id= finds it.
 *   delivery_destination?: OrderDeliveryDestinationInput, // Where the backing order's items are shipped or delivered, the same as order creation accepts.
 *   discounts?: list<InvoiceOrderDiscount>, // Discounts to apply to the backing order, in the shape order creation accepts.
 *   internal_note?: string, // A note for your team on the backing order. Buyer reads leave it out. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   inventory_routing_source?: InventoryRoutingSourceInput, // Where this invoice backing order's tracked demand is routed: a fixed Location, an allocation policy, or an immutable policy revision. Required when any line tracks inventory.
 *   line_items: list<CreateOrderLineItemInput>, // The items to bill, at least one, in the shape order creation accepts. A custom line without variant_id or bundle_id must set fulfillment.requirement.
 *   requested_tip?: CreateOrderTip, // A tip to request from the buyer on the backing order.
 *   tax?: OrderTaxInput, // Tax inputs for the backing order, the same as order creation accepts. Validation errors name fields under quick_pay.tax.
 * }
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
 * @phpstan-type InvoiceScheduleEntryWriteDeposit array{
 *   amount_specification: InvoiceScheduleAmountSpecificationInput, // How much the entry collects. Deposits and installments use fixed or percentage, and the balance uses remaining_balance.
 *   due: InvoiceScheduleDueWrite, // When the entry is due. Deposits use at_issue or date, installments use date, and the balance uses invoice_due_date, date, or on_request. The invoice must resolve to payment_due.type none to use on_request.
 *   invoice_schedule_entry_id?: string, // An existing entry's ID, to keep that entry when you replace the schedule on PATCH. Omit it to add a new entry.
 *   kind: 'deposit', // The entry's role in the schedule.
 * }
 * @phpstan-type InvoiceScheduleEntryWriteInstallment array{
 *   amount_specification: InvoiceScheduleAmountSpecificationInput, // How much the entry collects. Deposits and installments use fixed or percentage, and the balance uses remaining_balance.
 *   due: InvoiceScheduleDueWrite, // When the entry is due. Deposits use at_issue or date, installments use date, and the balance uses invoice_due_date, date, or on_request. The invoice must resolve to payment_due.type none to use on_request.
 *   invoice_schedule_entry_id?: string, // An existing entry's ID, to keep that entry when you replace the schedule on PATCH. Omit it to add a new entry.
 *   kind: 'installment', // The entry's role in the schedule.
 * }
 * @phpstan-type InvoiceScheduleEntryWriteBalance array{
 *   amount_specification: InvoiceScheduleAmountSpecificationInput, // How much the entry collects. Deposits and installments use fixed or percentage, and the balance uses remaining_balance.
 *   due: InvoiceScheduleDueWrite, // When the entry is due. Deposits use at_issue or date, installments use date, and the balance uses invoice_due_date, date, or on_request. The invoice must resolve to payment_due.type none to use on_request.
 *   invoice_schedule_entry_id?: string, // An existing entry's ID, to keep that entry when you replace the schedule on PATCH. Omit it to add a new entry.
 *   kind: 'balance', // The entry's role in the schedule.
 * }
 * @phpstan-type InvoiceScheduleEntryWrite InvoiceScheduleEntryWriteDeposit|InvoiceScheduleEntryWriteInstallment|InvoiceScheduleEntryWriteBalance
 * @phpstan-type CreateInvoiceRequestOrder array{
 *   cc_emails?: list<string>, // Additional addresses copied on the invoice email and every reminder.
 *   collection?: InvoiceCollectionInput, // How the invoice is collected. Omit it to use merchant_default. The invoice's collection object returns the resolved mode, and you can send it back unchanged on update.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system. Use it as your sync key: it isn't printed on the invoice, and GET /v1/invoices filters on it by exact match.
 *   footer?: string, // Fine print at the bottom of the invoice and PDF. Omit it to use the invoice settings default_footer.
 *   issue?: CreateInvoiceIssueRequest, // Issue the invoice immediately after creating it. An empty object uses merchant_default delivery. Cannot be combined with a scheduled_issue_at timestamp.
 *   memo?: string, // Message to the customer, printed on the invoice and PDF. Omit it to use the invoice settings default_memo.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   order_id: string, // The open order to bill. It must have no payments, refunds, or other active invoice. Send exactly one of order_id or quick_pay.
 *   payment_due?: InvoicePaymentDueInput, // When the invoice is due. Omit it to use merchant_default. The invoice's payment_due object returns the resolved type, and you can send it back unchanged on update.
 *   platform_fee_rule?: PlatformFeeRuleInput, // Sets the platform fee for each payment Flint collects for this invoice. Only a partner app install token can set or remove a platform fee rule.
 *   po_number?: string, // The buyer's purchase order number, printed on the invoice and PDF.
 *   quick_pay?: CreateInvoiceQuickPayRequest, // Order details for an invoice with no existing order. Flint creates the backing order from them. Send exactly one of order_id or quick_pay.
 *   recipient_email?: string|null, // Where Flint emails the invoice and its reminders. Defaults to the linked customer's email when omitted at creation. Send null to leave it unset at creation; PATCH null clears it. Required at issue when delivery resolves to email, and when you schedule the issue.
 *   reference?: string, // Your reference for the invoice, printed on the invoice and PDF. Put the buyer's purchase order number in po_number instead.
 *   remit_to_address?: AddressInput, // Where the buyer sends offline payments, printed on the invoice. Omit it to use the invoice settings remit-to address.
 *   schedule_entries?: list<InvoiceScheduleEntryWrite>, // Complete draft payment schedule with at most 14 entries. With buyer_initiated or automatic collection, each schedule entry, including the final balance, must resolve to at least the card payment minimum for the invoice currency (USD 0.50 for USD invoices). External collection allows smaller positive entries. Validation errors identify the entry by index, such as schedule_entries[3].kind. Enum values are case-sensitive and must not contain surrounding whitespace. Omission preserves the current or default schedule; [] clears the authored schedule. Null is not accepted. On PATCH, include invoice_schedule_entry_id to retain an entry and expected_version to detect concurrent edits.
 *   scheduled_issue_at?: string|\DateTimeInterface|null, // When Flint issues and delivers this draft, as an RFC 3339 timestamp in the future. A scheduled issue delivers by email, so the draft needs recipient_email. Cannot be combined with issue. null is the same as omitting it.
 *   service_date?: string, // The calendar date of the billed service, in YYYY-MM-DD format. The invoice and PDF print it as written, without timezone conversion.
 *   type: 'order', // Selects the type branch.
 * }
 * @phpstan-type CreateInvoiceRequestQuickPay array{
 *   cc_emails?: list<string>, // Additional addresses copied on the invoice email and every reminder.
 *   collection?: InvoiceCollectionInput, // How the invoice is collected. Omit it to use merchant_default. The invoice's collection object returns the resolved mode, and you can send it back unchanged on update.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system. Use it as your sync key: it isn't printed on the invoice, and GET /v1/invoices filters on it by exact match.
 *   footer?: string, // Fine print at the bottom of the invoice and PDF. Omit it to use the invoice settings default_footer.
 *   issue?: CreateInvoiceIssueRequest, // Issue the invoice immediately after creating it. An empty object uses merchant_default delivery. Cannot be combined with a scheduled_issue_at timestamp.
 *   memo?: string, // Message to the customer, printed on the invoice and PDF. Omit it to use the invoice settings default_memo.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   order_id?: string, // The open order to bill. It must have no payments, refunds, or other active invoice. Send exactly one of order_id or quick_pay.
 *   payment_due?: InvoicePaymentDueInput, // When the invoice is due. Omit it to use merchant_default. The invoice's payment_due object returns the resolved type, and you can send it back unchanged on update.
 *   platform_fee_rule?: PlatformFeeRuleInput, // Sets the platform fee for each payment Flint collects for this invoice. Only a partner app install token can set or remove a platform fee rule.
 *   po_number?: string, // The buyer's purchase order number, printed on the invoice and PDF.
 *   quick_pay: CreateInvoiceQuickPayRequest, // Order details for an invoice with no existing order. Flint creates the backing order from them. Send exactly one of order_id or quick_pay.
 *   recipient_email?: string|null, // Where Flint emails the invoice and its reminders. Defaults to the linked customer's email when omitted at creation. Send null to leave it unset at creation; PATCH null clears it. Required at issue when delivery resolves to email, and when you schedule the issue.
 *   reference?: string, // Your reference for the invoice, printed on the invoice and PDF. Put the buyer's purchase order number in po_number instead.
 *   remit_to_address?: AddressInput, // Where the buyer sends offline payments, printed on the invoice. Omit it to use the invoice settings remit-to address.
 *   schedule_entries?: list<InvoiceScheduleEntryWrite>, // Complete draft payment schedule with at most 14 entries. With buyer_initiated or automatic collection, each schedule entry, including the final balance, must resolve to at least the card payment minimum for the invoice currency (USD 0.50 for USD invoices). External collection allows smaller positive entries. Validation errors identify the entry by index, such as schedule_entries[3].kind. Enum values are case-sensitive and must not contain surrounding whitespace. Omission preserves the current or default schedule; [] clears the authored schedule. Null is not accepted. On PATCH, include invoice_schedule_entry_id to retain an entry and expected_version to detect concurrent edits.
 *   scheduled_issue_at?: string|\DateTimeInterface|null, // When Flint issues and delivers this draft, as an RFC 3339 timestamp in the future. A scheduled issue delivers by email, so the draft needs recipient_email. Cannot be combined with issue. null is the same as omitting it.
 *   service_date?: string, // The calendar date of the billed service, in YYYY-MM-DD format. The invoice and PDF print it as written, without timezone conversion.
 *   type: 'quick_pay', // Selects the type branch.
 * }
 * @phpstan-type CreateInvoiceRequest CreateInvoiceRequestOrder|CreateInvoiceRequestQuickPay
 * @phpstan-type GetParams array{
 *   expand?: list<'customer'|'order'>, // Include related objects in the response. Supported expansions: customer, order. Expansion requires commerce.invoices.read plus the read scope for each expanded resource. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateInvoiceQuickPayRequest array{
 *   discounts?: list<InvoiceOrderDiscount>, // All discounts to apply. Omit or send an empty list to remove existing discounts.
 *   line_items: list<CreateOrderLineItemInputCustom>, // All replacement lines. Use custom lines with fulfillment.requirement set to none and the invoice's existing currency.
 *   tax?: OrderTaxInput, // Tax inputs for the replacement lines. Omit to use the merchant's current tax settings.
 * }
 * @phpstan-type UpdateInvoiceRequest array{
 *   cc_emails?: list<string>, // Additional addresses copied on the invoice email and every reminder. Send the complete list; [] removes every address.
 *   collection?: InvoiceCollectionInput, // How the invoice is collected. Send the invoice's collection object back unchanged, or a new one. merchant_default resolves again from invoice settings when the draft is written.
 *   expected_order_version?: int, // Optional version last read from the invoice's backing order. Send it with quick_pay to require that exact order version.
 *   expected_version?: int, // Invoice version last read. Required when schedule_entries, quick_pay, or platform_fee_rule is present.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Use it as your sync key: it isn't printed on the invoice, and GET /v1/invoices filters on it by exact match. Send null to clear it.
 *   footer?: string|null, // Fine print at the bottom of the invoice and PDF. Send null to clear it.
 *   memo?: string|null, // Message to the customer, printed on the invoice and PDF. Send null to clear it.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   payment_due?: InvoicePaymentDueInput, // When the invoice is due. Send the invoice's payment_due object back unchanged, or a new one. Sending payment_terms captures the term's current revision again.
 *   platform_fee_rule?: PlatformFeeRuleInput|null, // Replace the whole rule or send null to remove it. Requires expected_version. Accepted while the invoice is draft, open, or partially paid. Only a partner app install token can set or remove a platform fee rule.
 *   po_number?: string|null, // The buyer's purchase order number, printed on the invoice and PDF. Send null to clear it.
 *   quick_pay?: UpdateInvoiceQuickPayRequest, // Replace pricing on a Quick Pay draft with custom lines and no delivery, collection activity, charges, or tip. Recalculates the invoice and its backing order together. Omit to keep the pricing inputs.
 *   recipient_email?: string|null, // Where Flint emails the invoice and its reminders. Defaults to the linked customer's email when omitted at creation. Send null to leave it unset at creation; PATCH null clears it. Required at issue when delivery resolves to email, and when you schedule the issue. Send null to clear it.
 *   reference?: string|null, // Your reference for the invoice, printed on the invoice and PDF. Put the buyer's purchase order number in po_number instead. Send null to clear it.
 *   reminders_paused?: bool, // Pauses (true) or resumes (false) the automatic reminder cadence. Accepted only on an open or partially paid invoice with a balance remaining, alone or with expected_version and platform_fee_rule. While paused, manual send-reminder calls still work, and invoice.overdue and invoice.late_fee_due still fire. For an on-request balance, Flint checks the pause when the reminder job runs and before sending. Other reminders that passed while paused do not fire on resume. Sending the current value succeeds without changing the invoice.
 *   remit_to_address?: AddressInput, // Where the buyer sends offline payments, printed on the invoice. Omit it to use the invoice settings remit-to address.
 *   schedule_entries?: list<InvoiceScheduleEntryWrite>, // Complete draft payment schedule with at most 14 entries. With buyer_initiated or automatic collection, each schedule entry, including the final balance, must resolve to at least the card payment minimum for the invoice currency (USD 0.50 for USD invoices). External collection allows smaller positive entries. Validation errors identify the entry by index, such as schedule_entries[3].kind. Enum values are case-sensitive and must not contain surrounding whitespace. Omission preserves the current or default schedule; [] clears the authored schedule. Null is not accepted. On PATCH, include invoice_schedule_entry_id to retain an entry and expected_version to detect concurrent edits.
 *   scheduled_issue_at?: string|\DateTimeInterface|null, // When Flint issues and delivers this draft, as an RFC 3339 timestamp in the future. A scheduled issue delivers by email, so the draft needs recipient_email. Clearing it cancels the scheduled issue. Send null to clear it.
 *   service_date?: string|null, // The calendar date of the billed service, in YYYY-MM-DD format. The invoice and PDF print it as written, without timezone conversion. Send null to clear it.
 * }
 * @phpstan-type ListActivitiesParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   activity_type?: list<'draft_created'|'issued'|'sent'|'delivery_sent'|'reminder_sent'|'viewed'|'payment_attempt_started'|'payment_applied'|'manual_payment_recorded'|'manual_payment_reversed'|'refund_succeeded'|'voided'|'token_regenerated'|'collection_blocked'|'collection_block_resolved'|'updated'|'marked_uncollectible'|'payment_processing'|'issue_failed'|'overdue'|'reminder_due'|'payment_requested'|'late_fee_due'|'late_fee_assessed'|'late_fee_waived'|'credited'|'payment_failed'|'payment_canceled'|'payment_returned'|'reopened'|'credit_note_allocated'|'credit_note_allocation_reversed'>, // Filter by activity_type. The output-only catch-all other is not accepted. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type CollectInvoiceRequest array{
 *   invoice_schedule_entry_id?: string, // The schedule entry to collect, identified by currently_due_schedule_entry_id. On an open order, send this field explicitly to collect a later entry while an earlier payment is under verification. Otherwise, omitting it collects the entry that is currently due. Omit it for invoices without a schedule.
 *   payment_method_id?: string, // Optional. The customer's saved payment method to charge. Omit it to charge the invoice's `collection.payment_method_id`. The method must be active, belong to the invoice's customer, allow charges without the buyer present, and be a payment option the invoice allows. If the invoice has no method either, the request is refused. Only invoices collected automatically can be collected this way.
 * }
 * @phpstan-type ListDeliveryAttemptsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type IssueInvoiceRequest array{
 *   delivery_mode?: 'merchant_default'|'email'|'caller_managed', // How the invoice reaches its recipient. Omit it to use merchant_default.
 *   expected_version?: int, // Invoice version last read. Optional; a stale version returns VERSION_CONFLICT.
 * }
 * @phpstan-type ListLateFeesParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type AssessInvoiceLateFeeRequest array{
 *   invoice_schedule_entry_id?: string, // Required on an invoice with a payment schedule, where it names the entry whose outstanding balance and due date the fee is based on. Omit it on an invoice without a schedule.
 * }
 * @phpstan-type WaiveInvoiceLateFeeRequest array{
 *   reason_message: string, // Your note explaining this action.
 * }
 * @phpstan-type ListManualPaymentsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   idempotency_key?: string, // Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is exact and case-sensitive. Returns only resources created in your caller namespace, plus resources created before caller scoping under the original key. Returns current authorized resources, not the recorded response. A pending resource does not prove that the operation succeeded, and an empty list does not prove that it had no effect. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown.
 * }
 * @phpstan-type CreateInvoiceManualPaymentRequest array{
 *   amount_money: Money, // Positive amount received outside Flint, in the invoice currency, no more than outstanding_money for an open invoice or written_off_money for an uncollectible invoice.
 *   expected_invoice_version?: int, // Expected version of the invoice.
 *   note?: string, // Note about the offline payment, up to 4096 characters.
 *   payment_reference?: string, // Caller-owned check, wire, or bank reference, stored unmodified.
 *   received_at?: string|\DateTimeInterface, // When the payment was received. Defaults to now.
 * }
 * @phpstan-type ReverseInvoiceManualPaymentRequest array{
 *   expected_version?: int, // Expected version of the invoice.
 *   reversal_note?: string, // Why the offline payment is being reversed, up to 4096 characters.
 *   reversed_at?: string|\DateTimeInterface, // When the payment was reversed. Defaults to now and must not precede received_at.
 * }
 * @phpstan-type ResourceVersionRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 * }
 * @phpstan-type ListPaymentAttemptsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   idempotency_key?: string, // Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is exact and case-sensitive. Returns only resources created in your caller namespace, plus resources created before caller scoping under the original key. Returns current authorized resources, not the recorded response. A pending resource does not prove that the operation succeeded, and an empty list does not prove that it had no effect. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown.
 * }
 * @phpstan-type RequestInvoicePaymentRequest array{
 *   due_date?: string, // The date to pay by in the invoice's time zone. Defaults to today and can be up to 90 days ahead.
 *   expected_version?: int, // The invoice version you last read. The request fails if it changed.
 * }
 */
final class Invoices extends \Flint\Core\Service
{
    /**
     * List invoices
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\Invoice>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/invoices', [], $params, null);
    }

    /**
     * Create invoice
     *
     * @param CreateInvoiceRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\Invoice
    {
        return $this->api->call('POST /v1/invoices', [], $params, $idempotencyKey);
    }

    /**
     * Get invoice
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $invoiceId, #[\SensitiveParameter] array $params = []): \Flint\Model\Invoice
    {
        return $this->api->call('GET /v1/invoices/{invoice_id}', [$invoiceId], $params, null);
    }

    /**
     * Update invoice
     *
     * @param UpdateInvoiceRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $invoiceId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Invoice
    {
        return $this->api->call('PATCH /v1/invoices/{invoice_id}', [$invoiceId], $params, $idempotencyKey);
    }

    /**
     * List invoice activities
     *
     * @param ListActivitiesParams $params
     * @return \Flint\Page<\Flint\Model\InvoiceActivity>
     * @throws \Flint\FlintException
     */
    public function listActivities(string $invoiceId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/invoices/{invoice_id}/activities', [$invoiceId], $params, null);
    }

    /**
     * Collect invoice
     *
     * @param CollectInvoiceRequest $params
     * @throws \Flint\FlintException
     */
    public function collect(string $invoiceId, #[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\CollectInvoiceResult
    {
        return $this->api->call('POST /v1/invoices/{invoice_id}/collect', [$invoiceId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * List invoice delivery attempts
     *
     * @param ListDeliveryAttemptsParams $params
     * @return \Flint\Page<\Flint\Model\InvoiceDeliveryAttempt>
     * @throws \Flint\FlintException
     */
    public function listDeliveryAttempts(string $invoiceId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/invoices/{invoice_id}/delivery-attempts', [$invoiceId], $params, null);
    }

    /**
     * Issue invoice
     *
     * @param IssueInvoiceRequest $params
     * @throws \Flint\FlintException
     */
    public function issue(string $invoiceId, #[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\Invoice
    {
        return $this->api->call('POST /v1/invoices/{invoice_id}/issue', [$invoiceId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * List invoice late fees
     *
     * @param ListLateFeesParams $params
     * @return \Flint\Page<\Flint\Model\InvoiceLateFee>
     * @throws \Flint\FlintException
     */
    public function listLateFees(string $invoiceId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/invoices/{invoice_id}/late-fees', [$invoiceId], $params, null);
    }

    /**
     * Assess an invoice late fee
     *
     * @param AssessInvoiceLateFeeRequest $params
     * @throws \Flint\FlintException
     */
    public function createLateFee(string $invoiceId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Invoice
    {
        return $this->api->call('POST /v1/invoices/{invoice_id}/late-fees', [$invoiceId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Waive an unpaid invoice late fee
     *
     * @param WaiveInvoiceLateFeeRequest $params
     * @throws \Flint\FlintException
     */
    public function waiveLateFee(string $invoiceId, string $invoiceLateFeeId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Invoice
    {
        return $this->api->call('POST /v1/invoices/{invoice_id}/late-fees/{invoice_late_fee_id}/waive', [$invoiceId, $invoiceLateFeeId], $params, $idempotencyKey);
    }

    /**
     * List invoice manual payments
     *
     * @param ListManualPaymentsParams $params
     * @return \Flint\Page<\Flint\Model\InvoiceManualPayment>
     * @throws \Flint\FlintException
     */
    public function listManualPayments(string $invoiceId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/invoices/{invoice_id}/manual-payments', [$invoiceId], $params, null);
    }

    /**
     * Create invoice manual payment
     *
     * @param CreateInvoiceManualPaymentRequest $params
     * @throws \Flint\FlintException
     */
    public function createManualPayment(string $invoiceId, #[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\InvoiceManualPaymentResult
    {
        return $this->api->call('POST /v1/invoices/{invoice_id}/manual-payments', [$invoiceId], $params, $idempotencyKey);
    }

    /**
     * Get invoice manual payment
     *
     * @throws \Flint\FlintException
     */
    public function getManualPayment(string $invoiceId, string $invoiceManualPaymentId): \Flint\Model\InvoiceManualPayment
    {
        return $this->api->call('GET /v1/invoices/{invoice_id}/manual-payments/{invoice_manual_payment_id}', [$invoiceId, $invoiceManualPaymentId], null, null);
    }

    /**
     * Reverse manual invoice payment
     *
     * @param ReverseInvoiceManualPaymentRequest $params
     * @throws \Flint\FlintException
     */
    public function reverseManualPayment(string $invoiceId, string $invoiceManualPaymentId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\InvoiceManualPaymentResult
    {
        return $this->api->call('POST /v1/invoices/{invoice_id}/manual-payments/{invoice_manual_payment_id}/reverse', [$invoiceId, $invoiceManualPaymentId], func_num_args() > 2 ? $params : null, $idempotencyKey);
    }

    /**
     * Mark invoice uncollectible
     *
     * @param ResourceVersionRequest $params
     * @throws \Flint\FlintException
     */
    public function markUncollectible(string $invoiceId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Invoice
    {
        return $this->api->call('POST /v1/invoices/{invoice_id}/mark-uncollectible', [$invoiceId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * List invoice payment attempts
     *
     * @param ListPaymentAttemptsParams $params
     * @return \Flint\Page<\Flint\Model\InvoicePaymentAttempt>
     * @throws \Flint\FlintException
     */
    public function listPaymentAttempts(string $invoiceId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/invoices/{invoice_id}/payment-attempts', [$invoiceId], $params, null);
    }

    /**
     * Get invoice payment attempt
     *
     * @throws \Flint\FlintException
     */
    public function getPaymentAttempt(string $invoiceId, string $invoicePaymentAttemptId): \Flint\Model\InvoicePaymentAttempt
    {
        return $this->api->call('GET /v1/invoices/{invoice_id}/payment-attempts/{invoice_payment_attempt_id}', [$invoiceId, $invoicePaymentAttemptId], null, null);
    }

    /**
     * Cancel invoice payment attempt
     *
     * @throws \Flint\FlintException
     */
    public function cancelPaymentAttempt(string $invoiceId, string $invoicePaymentAttemptId, ?string $idempotencyKey = null): \Flint\Model\InvoicePaymentAttempt
    {
        return $this->api->call('POST /v1/invoices/{invoice_id}/payment-attempts/{invoice_payment_attempt_id}/cancel', [$invoiceId, $invoicePaymentAttemptId], null, $idempotencyKey);
    }

    /**
     * Download invoice PDF
     *
     * @throws \Flint\FlintException
     */
    public function getPDF(string $invoiceId): \Flint\Download
    {
        return $this->api->call('GET /v1/invoices/{invoice_id}/pdf', [$invoiceId], null, null);
    }

    /**
     * Regenerate invoice public link
     *
     * @param ResourceVersionRequest $params
     * @throws \Flint\FlintException
     */
    public function regeneratePublicLink(string $invoiceId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Invoice
    {
        return $this->api->call('POST /v1/invoices/{invoice_id}/regenerate-public-link', [$invoiceId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Request invoice payment
     *
     * @param RequestInvoicePaymentRequest $params
     * @throws \Flint\FlintException
     */
    public function requestPayment(string $invoiceId, #[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\Invoice
    {
        return $this->api->call('POST /v1/invoices/{invoice_id}/request-payment', [$invoiceId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Send invoice reminder
     *
     * @throws \Flint\FlintException
     */
    public function sendReminder(string $invoiceId, ?string $idempotencyKey = null): \Flint\Model\Invoice
    {
        return $this->api->call('POST /v1/invoices/{invoice_id}/send-reminder', [$invoiceId], null, $idempotencyKey);
    }

    /**
     * Void invoice
     *
     * @param ResourceVersionRequest $params
     * @throws \Flint\FlintException
     */
    public function void(string $invoiceId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Invoice
    {
        return $this->api->call('POST /v1/invoices/{invoice_id}/void', [$invoiceId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }
}

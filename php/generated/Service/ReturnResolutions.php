<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   action_required_by?: list<'buyer'|'merchant'|'integration'>, // Filter by action required by. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   corrects_return_resolution_id?: string, // Filter by corrects return resolution id.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   query?: string, // Search by return resolution ID or external reference ID.
 *   resolution_type?: list<'refund'|'exchange'|'replacement'|'store_credit'|'no_monetary_action'|'correction'>, // Filter by resolution type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   return_id?: string, // Filter by return id.
 *   return_line_item_id?: string, // Filter by return line item id.
 *   return_policy_revision_id?: string, // Filter by return policy revision id.
 *   status?: list<'proposed'|'pending'|'requires_action'|'completed'|'failed'|'canceled'>, // Filter by status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 *   expand?: list<'replacement_order'>, // Include related objects in the response. Supported expansions: replacement_order. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type ReturnResolutionAdjustmentInput array{
 *   adjustment_type: 'return_shipping_fee'|'restocking_fee'|'other_fee'|'goodwill_credit'|'price_correction'|'other', // What the fee or credit is for.
 *   applied_amount_money: Money, // Amount that counts toward the resolution. It can't exceed `assessed_amount_money`, and is zero when the adjustment is waived.
 *   assessed_amount_money: Money, // Amount the fee or credit comes to before any waiver. Same currency as `applied_amount_money`.
 *   reason: 'return_policy'|'inspection_result'|'return_shipping_cost'|'customer_service'|'manual_correction'|'other', // Why the adjustment was made.
 *   reason_message?: string, // Optional detail about `reason`, kept with the record.
 *   return_line_item_id?: string, // ID of the Return line a deduction applies to. Absent when it applies to the resolution as a whole.
 *   status?: 'applied'|'waived', // Whether the adjustment counts toward the buyer's value. A waived adjustment applies zero.
 *   value_effect: 'deduction'|'credit', // Whether the adjustment reduces or increases what the buyer receives.
 *   waiver_reason?: 'policy_override'|'merchant_review'|'customer_service'|'other', // Why the adjustment was waived.
 *   waiver_reason_message?: string, // Detail about `waiver_reason`.
 * }
 * @phpstan-type ReturnResolutionLineItemInput array{
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   return_line_item_id: string, // ID of the Return line the resolution covers.
 * }
 * @phpstan-type MetadataInput array<string, string>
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
 * @phpstan-type ReturnReplacementLineItemInputVariant array{
 *   bundle_id?: string, // ID of the bundle to send. Used when `type` is `bundle`.
 *   description?: string, // Description of the replacement item.
 *   fulfillment?: LineItemFulfillmentRequestInput, // Fulfillment requirements for custom replacement merchandise, using the same input as an order line. Required for custom lines; catalog lines use their catalog fulfillment profile.
 *   name?: string, // Name of the replacement item. Required when `type` is `custom`. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   sku?: string, // SKU of the replacement item.
 *   tax?: OrderDraftLineItemTaxRequestInput, // Tax inputs for this replacement, in the same shape as a draft order line's tax. Only merchants can supply them. Omit on a proposed line edit to keep its tax inputs. With automatic tax, custom merchandise accepts taxable (default true) and line_item_tax_category (default: the order's default category); catalog merchandise uses its catalog taxability. With external tax, send calculation; an unambiguous original calculation for matching returned merchandise at the original destination is reused when you omit it.
 *   type: 'variant', // The source of the replacement merchandise: variant, bundle, or custom.
 *   unit_price_money?: Money, // Price of one replacement unit. Required when `type` is `custom` or `pricing_basis` is `merchant_agreed_price`.
 *   variant_id: string, // ID of the variant to send. Used when `type` is `variant`.
 * }
 * @phpstan-type ReturnReplacementLineItemInputBundle array{
 *   bundle_id: string, // ID of the bundle to send. Used when `type` is `bundle`.
 *   description?: string, // Description of the replacement item.
 *   fulfillment?: LineItemFulfillmentRequestInput, // Fulfillment requirements for custom replacement merchandise, using the same input as an order line. Required for custom lines; catalog lines use their catalog fulfillment profile.
 *   name?: string, // Name of the replacement item. Required when `type` is `custom`. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   sku?: string, // SKU of the replacement item.
 *   tax?: OrderDraftLineItemTaxRequestInput, // Tax inputs for this replacement, in the same shape as a draft order line's tax. Only merchants can supply them. Omit on a proposed line edit to keep its tax inputs. With automatic tax, custom merchandise accepts taxable (default true) and line_item_tax_category (default: the order's default category); catalog merchandise uses its catalog taxability. With external tax, send calculation; an unambiguous original calculation for matching returned merchandise at the original destination is reused when you omit it.
 *   type: 'bundle', // The source of the replacement merchandise: variant, bundle, or custom.
 *   unit_price_money?: Money, // Price of one replacement unit. Required when `type` is `custom` or `pricing_basis` is `merchant_agreed_price`.
 *   variant_id?: string, // ID of the variant to send. Used when `type` is `variant`.
 * }
 * @phpstan-type ReturnReplacementLineItemInputCustom array{
 *   bundle_id?: string, // ID of the bundle to send. Used when `type` is `bundle`.
 *   description?: string, // Description of the replacement item.
 *   fulfillment: LineItemFulfillmentRequestInput, // Fulfillment requirements for custom replacement merchandise, using the same input as an order line. Required for custom lines; catalog lines use their catalog fulfillment profile.
 *   name: string, // Name of the replacement item. Required when `type` is `custom`. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   sku?: string, // SKU of the replacement item.
 *   tax?: OrderDraftLineItemTaxRequestInput, // Tax inputs for this replacement, in the same shape as a draft order line's tax. Only merchants can supply them. Omit on a proposed line edit to keep its tax inputs. With automatic tax, custom merchandise accepts taxable (default true) and line_item_tax_category (default: the order's default category); catalog merchandise uses its catalog taxability. With external tax, send calculation; an unambiguous original calculation for matching returned merchandise at the original destination is reused when you omit it.
 *   type: 'custom', // The source of the replacement merchandise: variant, bundle, or custom.
 *   unit_price_money?: Money, // Price of one replacement unit. Required when `type` is `custom` or `pricing_basis` is `merchant_agreed_price`.
 *   variant_id?: string, // ID of the variant to send. Used when `type` is `variant`.
 * }
 * @phpstan-type ReturnReplacementLineItemInput ReturnReplacementLineItemInputVariant|ReturnReplacementLineItemInputBundle|ReturnReplacementLineItemInputCustom
 * @phpstan-type CreateReturnResolutionRequestStandard array{
 *   adjustments?: list<ReturnResolutionAdjustmentInput>, // Fees, credits, and waivers to apply to the resolution, up to 50. When you create a resolution for return lines, Flint applies each line's policy restocking fee unless you send a restocking deduction or waiver for that line. With multiple lines, use return_line_item_id to select the fee to override.
 *   expected_return_version?: int, // Optional version of the parent Return. A stale value returns VERSION_CONFLICT with the Return ID and its current version.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   gift_card_refund_destination?: 'original'|'new_gift_card', // Where the gift-card-paid portion is refunded. original credits the original gift card; new_gift_card issues new gift cards. Accepted for refund, exchange, and correction, except a correction of store_credit. Omit for store_credit, replacement, and no_monetary_action; sending it returns INVALID_REQUEST with a NOT_ALLOWED detail at gift_card_refund_destination and conflicting_fields naming resolution_type. Store credit and its corrections always issue new gift cards. PATCH can change it only while proposed. Retry persists the chosen destination before starting the new attempt.
 *   line_items: list<ReturnResolutionLineItemInput>, // Return lines and quantities to cover, up to 100. Not allowed on a correction.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   pricing_basis?: 'original_price'|'current_price'|'merchant_agreed_price', // Required for merchant exchange and replacement requests. original_price preserves the selected units' net paid amounts using refund allocation; current_price uses catalog prices; merchant_agreed_price uses each supplied unit_price_money. Buyer requests must omit pricing_basis: replacements use original_price; exchanges use original_price when every replacement matches selected returned merchandise by variant, bundle, or product, otherwise current_price.
 *   replacement_line_items?: list<ReturnReplacementLineItemInput>, // Merchandise the buyer receives instead, up to 100. Send with `exchange` or `replacement`.
 *   resolution_type: 'refund'|'exchange'|'replacement'|'no_monetary_action'|'store_credit', // What the buyer gets for the approved quantity.
 *   return_id: string, // ID of the Return the resolution is for.
 * }
 * @phpstan-type CreateReturnResolutionRequestCorrection array{
 *   adjustments: list<ReturnResolutionAdjustmentInput>, // Fees, credits, and waivers to apply to the resolution, up to 50. When you create a resolution for return lines, Flint applies each line's policy restocking fee unless you send a restocking deduction or waiver for that line. With multiple lines, use return_line_item_id to select the fee to override.
 *   corrects_return_resolution_id: string, // ID of the settled resolution to correct. Send only with `resolution_type: correction`.
 *   expected_return_version?: int, // Optional version of the parent Return. A stale value returns VERSION_CONFLICT with the Return ID and its current version.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   gift_card_refund_destination?: 'original'|'new_gift_card', // Where the gift-card-paid portion is refunded. original credits the original gift card; new_gift_card issues new gift cards. Accepted for refund, exchange, and correction, except a correction of store_credit. Omit for store_credit, replacement, and no_monetary_action; sending it returns INVALID_REQUEST with a NOT_ALLOWED detail at gift_card_refund_destination and conflicting_fields naming resolution_type. Store credit and its corrections always issue new gift cards. PATCH can change it only while proposed. Retry persists the chosen destination before starting the new attempt.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   resolution_type: 'correction', // What the buyer gets for the approved quantity.
 *   return_id: string, // ID of the Return the resolution is for.
 * }
 * @phpstan-type CreateReturnResolutionRequest CreateReturnResolutionRequestStandard|CreateReturnResolutionRequestCorrection
 * @phpstan-type GetParams array{
 *   expand?: list<'payment_intents'|'refunds'|'replacement_order'>, // Include related objects in the response. Supported expansions: payment_intents, refunds, replacement_order. Expanded relationships are returned only when explicitly requested and authorized. Limits: at most 10 unique expand paths per request. To-many expansions are capped at 20 related objects per path.
 * }
 * @phpstan-type UpdateReturnResolutionAdjustmentInput array{
 *   adjustment_type: 'return_shipping_fee'|'restocking_fee'|'other_fee'|'goodwill_credit'|'price_correction'|'other', // What the fee or credit is for.
 *   applied_amount_money: Money, // Amount that counts toward the resolution. It can't exceed `assessed_amount_money`, and is zero when the adjustment is waived.
 *   assessed_amount_money: Money, // Amount the fee or credit comes to before any waiver. Same currency as `applied_amount_money`.
 *   reason: 'return_policy'|'inspection_result'|'return_shipping_cost'|'customer_service'|'manual_correction'|'other', // Why the adjustment was made.
 *   reason_message?: string, // Optional detail about `reason`, kept with the record.
 *   return_line_item_id?: string, // ID of the Return line a deduction applies to. Absent when it applies to the resolution as a whole.
 *   return_resolution_adjustment_id?: string, // Keep this member ID when updating an existing adjustment. Omit it to create a new adjustment.
 *   status?: 'applied'|'waived', // Whether the adjustment counts toward the buyer's value. A waived adjustment applies zero.
 *   value_effect: 'deduction'|'credit', // Whether the adjustment reduces or increases what the buyer receives.
 *   waiver_reason?: 'policy_override'|'merchant_review'|'customer_service'|'other', // Why the adjustment was waived.
 *   waiver_reason_message?: string, // Detail about `waiver_reason`.
 * }
 * @phpstan-type UpdateReturnResolutionLineItemInput array{
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   return_line_item_id: string, // ID of the Return line the resolution covers.
 *   return_resolution_line_item_id?: string, // ID of an existing resolution line to keep. Leave out to add a new line.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateReturnReplacementLineItemInputVariant array{
 *   bundle_id?: string, // ID of the bundle to send. Used when `type` is `bundle`.
 *   description?: string, // Description of the replacement item.
 *   fulfillment?: LineItemFulfillmentRequestInput, // Fulfillment requirements for custom replacement merchandise, using the same input as an order line. Required for custom lines; catalog lines use their catalog fulfillment profile.
 *   name?: string, // Name of the replacement item. Required when `type` is `custom`. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   return_replacement_line_item_id?: string, // ID of an existing replacement line to keep. Leave out to add a new line.
 *   sku?: string, // SKU of the replacement item.
 *   tax?: OrderDraftLineItemTaxRequestInput, // Tax inputs for this replacement, in the same shape as a draft order line's tax. Only merchants can supply them. Omit on a proposed line edit to keep its tax inputs. With automatic tax, custom merchandise accepts taxable (default true) and line_item_tax_category (default: the order's default category); catalog merchandise uses its catalog taxability. With external tax, send calculation; an unambiguous original calculation for matching returned merchandise at the original destination is reused when you omit it.
 *   type: 'variant', // The source of the replacement merchandise: variant, bundle, or custom.
 *   unit_price_money?: Money, // Price of one replacement unit. Required when `type` is `custom` or `pricing_basis` is `merchant_agreed_price`.
 *   variant_id: string, // ID of the variant to send. Used when `type` is `variant`.
 * }
 * @phpstan-type UpdateReturnReplacementLineItemInputBundle array{
 *   bundle_id: string, // ID of the bundle to send. Used when `type` is `bundle`.
 *   description?: string, // Description of the replacement item.
 *   fulfillment?: LineItemFulfillmentRequestInput, // Fulfillment requirements for custom replacement merchandise, using the same input as an order line. Required for custom lines; catalog lines use their catalog fulfillment profile.
 *   name?: string, // Name of the replacement item. Required when `type` is `custom`. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   return_replacement_line_item_id?: string, // ID of an existing replacement line to keep. Leave out to add a new line.
 *   sku?: string, // SKU of the replacement item.
 *   tax?: OrderDraftLineItemTaxRequestInput, // Tax inputs for this replacement, in the same shape as a draft order line's tax. Only merchants can supply them. Omit on a proposed line edit to keep its tax inputs. With automatic tax, custom merchandise accepts taxable (default true) and line_item_tax_category (default: the order's default category); catalog merchandise uses its catalog taxability. With external tax, send calculation; an unambiguous original calculation for matching returned merchandise at the original destination is reused when you omit it.
 *   type: 'bundle', // The source of the replacement merchandise: variant, bundle, or custom.
 *   unit_price_money?: Money, // Price of one replacement unit. Required when `type` is `custom` or `pricing_basis` is `merchant_agreed_price`.
 *   variant_id?: string, // ID of the variant to send. Used when `type` is `variant`.
 * }
 * @phpstan-type UpdateReturnReplacementLineItemInputCustom array{
 *   bundle_id?: string, // ID of the bundle to send. Used when `type` is `bundle`.
 *   description?: string, // Description of the replacement item.
 *   fulfillment: LineItemFulfillmentRequestInput, // Fulfillment requirements for custom replacement merchandise, using the same input as an order line. Required for custom lines; catalog lines use their catalog fulfillment profile.
 *   name: string, // Name of the replacement item. Required when `type` is `custom`. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   return_replacement_line_item_id?: string, // ID of an existing replacement line to keep. Leave out to add a new line.
 *   sku?: string, // SKU of the replacement item.
 *   tax?: OrderDraftLineItemTaxRequestInput, // Tax inputs for this replacement, in the same shape as a draft order line's tax. Only merchants can supply them. Omit on a proposed line edit to keep its tax inputs. With automatic tax, custom merchandise accepts taxable (default true) and line_item_tax_category (default: the order's default category); catalog merchandise uses its catalog taxability. With external tax, send calculation; an unambiguous original calculation for matching returned merchandise at the original destination is reused when you omit it.
 *   type: 'custom', // The source of the replacement merchandise: variant, bundle, or custom.
 *   unit_price_money?: Money, // Price of one replacement unit. Required when `type` is `custom` or `pricing_basis` is `merchant_agreed_price`.
 *   variant_id?: string, // ID of the variant to send. Used when `type` is `variant`.
 * }
 * @phpstan-type UpdateReturnReplacementLineItemInput UpdateReturnReplacementLineItemInputVariant|UpdateReturnReplacementLineItemInputBundle|UpdateReturnReplacementLineItemInputCustom
 * @phpstan-type UpdateReturnResolutionRequest array{
 *   adjustments?: list<UpdateReturnResolutionAdjustmentInput>, // Requires expected_version.
 *   expected_version?: int, // Required when any of these fields is present: line_items, replacement_line_items, adjustments.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   gift_card_refund_destination?: 'original'|'new_gift_card', // Where the gift-card-paid portion is refunded. original credits the original gift card; new_gift_card issues new gift cards. Accepted for refund, exchange, and correction, except a correction of store_credit. Omit for store_credit, replacement, and no_monetary_action; sending it returns INVALID_REQUEST with a NOT_ALLOWED detail at gift_card_refund_destination and conflicting_fields naming resolution_type. Store credit and its corrections always issue new gift cards. PATCH can change it only while proposed. Retry persists the chosen destination before starting the new attempt.
 *   line_items?: list<UpdateReturnResolutionLineItemInput>, // Requires expected_version.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   pricing_basis?: 'original_price'|'current_price'|'merchant_agreed_price', // Required for merchant exchange and replacement requests. original_price preserves the selected units' net paid amounts using refund allocation; current_price uses catalog prices; merchant_agreed_price uses each supplied unit_price_money. Buyer requests must omit pricing_basis: replacements use original_price; exchanges use original_price when every replacement matches selected returned merchandise by variant, bundle, or product, otherwise current_price.
 *   replacement_line_items?: list<UpdateReturnReplacementLineItemInput>, // Requires expected_version.
 * }
 * @phpstan-type CancelReturnResolutionRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   reason: 'buyer_request'|'merchant_request'|'duplicate'|'expired'|'created_in_error'|'other', // Why it is being canceled.
 *   reason_message?: string, // Optional detail about `reason`, kept with the record.
 * }
 * @phpstan-type ConfirmReturnResolutionRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 * }
 * @phpstan-type CreatePaymentLinkParams array{
 * }
 * @phpstan-type ReleaseReturnResolutionRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   reason: 'merchant_approved'|'exception_resolved'|'other', // Why the resolution is being released.
 *   reason_message?: string, // Optional detail about `reason`, kept with the record.
 * }
 * @phpstan-type RetryReturnResolutionRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   gift_card_refund_destination?: 'original'|'new_gift_card', // Where the gift-card-paid portion is refunded. original credits the original gift card; new_gift_card issues new gift cards. Accepted for refund, exchange, and correction, except a correction of store_credit. Omit for store_credit, replacement, and no_monetary_action; sending it returns INVALID_REQUEST with a NOT_ALLOWED detail at gift_card_refund_destination and conflicting_fields naming resolution_type. Store credit and its corrections always issue new gift cards. PATCH can change it only while proposed. Retry persists the chosen destination before starting the new attempt.
 *   reason: 'dependency_recovered'|'payment_method_updated'|'operator_retry'|'other', // Why the resolution is being run again.
 *   reason_message?: string, // Optional detail about `reason`, kept with the record.
 * }
 */
final class ReturnResolutions extends \Flint\Core\Service
{
    /**
     * List return resolutions
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\ReturnResolution>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/return-resolutions', [], $params, null);
    }

    /**
     * Create return resolution
     *
     * @param CreateReturnResolutionRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ReturnResolution
    {
        return $this->api->call('POST /v1/return-resolutions', [], $params, $idempotencyKey);
    }

    /**
     * Get return resolution
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $returnResolutionId, #[\SensitiveParameter] array $params = []): \Flint\Model\ReturnResolution
    {
        return $this->api->call('GET /v1/return-resolutions/{return_resolution_id}', [$returnResolutionId], $params, null);
    }

    /**
     * Update return resolution
     *
     * @param UpdateReturnResolutionRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $returnResolutionId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ReturnResolution
    {
        return $this->api->call('PATCH /v1/return-resolutions/{return_resolution_id}', [$returnResolutionId], $params, $idempotencyKey);
    }

    /**
     * Cancel return resolution
     *
     * @param CancelReturnResolutionRequest $params
     * @throws \Flint\FlintException
     */
    public function cancel(string $returnResolutionId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ReturnResolution
    {
        return $this->api->call('POST /v1/return-resolutions/{return_resolution_id}/cancel', [$returnResolutionId], $params, $idempotencyKey);
    }

    /**
     * Confirm return resolution
     *
     * @param ConfirmReturnResolutionRequest $params
     * @throws \Flint\FlintException
     */
    public function confirm(string $returnResolutionId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\ReturnResolution
    {
        return $this->api->call('POST /v1/return-resolutions/{return_resolution_id}/confirm', [$returnResolutionId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Create an exchange payment link
     *
     * @param CreatePaymentLinkParams $params
     * @throws \Flint\FlintException
     */
    public function createPaymentLink(string $returnResolutionId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\ReturnBalancePaymentLink
    {
        return $this->api->call('POST /v1/return-resolutions/{return_resolution_id}/payment-link', [$returnResolutionId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Release return resolution
     *
     * @param ReleaseReturnResolutionRequest $params
     * @throws \Flint\FlintException
     */
    public function release(string $returnResolutionId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ReturnResolution
    {
        return $this->api->call('POST /v1/return-resolutions/{return_resolution_id}/release', [$returnResolutionId], $params, $idempotencyKey);
    }

    /**
     * Retry return resolution
     *
     * @param RetryReturnResolutionRequest $params
     * @throws \Flint\FlintException
     */
    public function retry(string $returnResolutionId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ReturnResolution
    {
        return $this->api->call('POST /v1/return-resolutions/{return_resolution_id}/retry', [$returnResolutionId], $params, $idempotencyKey);
    }
}

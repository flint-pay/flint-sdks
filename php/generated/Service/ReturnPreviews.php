<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ReturnEligibilityLineItemRequestInput array{
 *   fulfillment_id?: string, // ID of the fulfillment the units were delivered in.
 *   order_line_item_id: string, // ID of the order line item being returned.
 *   requested_quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   requested_resolution_type?: 'refund'|'exchange'|'replacement'|'no_monetary_action'|'store_credit', // Outcome requested for this line. Eligibility checks it against the policy's allowed resolution types.
 *   return_reason_id?: string, // ID of the return reason for this line. The reason must be active.
 * }
 * @phpstan-type ReturnEligibilitySelectionAllRemainingFulfilledInput array{
 *   line_items?: list<ReturnEligibilityLineItemRequestInput>, // The lines to check or return, each naming an order line item.
 *   selection_type: 'all_remaining_fulfilled', // How the selection picks units.
 * }
 * @phpstan-type ReturnEligibilitySelectionLineItemsInput array{
 *   line_items: list<ReturnEligibilityLineItemRequestInput>, // The lines to check or return, each naming an order line item.
 *   selection_type: 'line_items', // How the selection picks units.
 * }
 * @phpstan-type ReturnEligibilitySelectionInput ReturnEligibilitySelectionAllRemainingFulfilledInput|ReturnEligibilitySelectionLineItemsInput
 * @phpstan-type CreateReturnEligibilityPreviewRequest array{
 *   include_exchange_variants?: bool, // Include eligible exchange alternatives with current catalog prices and stock.
 *   order_id: string, // ID of the Order to return items from.
 *   selection: ReturnEligibilitySelectionInput, // Which fulfilled units to check.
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
 * @phpstan-type CreateReturnResolutionPreviewRequestStandard array{
 *   adjustments?: list<ReturnResolutionAdjustmentInput>, // Fees, credits, and waivers to apply to the resolution, up to 50. When you create a resolution for return lines, Flint applies each line's policy restocking fee unless you send a restocking deduction or waiver for that line. With multiple lines, use return_line_item_id to select the fee to override.
 *   expected_return_version?: int, // Optional version of the parent Return. A stale value returns VERSION_CONFLICT with the Return ID and its current version.
 *   gift_card_refund_destination?: 'original'|'new_gift_card', // Where the gift-card-paid portion would be refunded. original credits the original gift card; new_gift_card issues new gift cards. Accepted for refund, exchange, and correction, except a correction of store_credit. Omit for store_credit, replacement, and no_monetary_action. An unsupported selection returns INVALID_REQUEST with a NOT_ALLOWED detail at resolution.gift_card_refund_destination and conflicting_fields naming resolution.resolution_type. Store credit and its corrections always issue new gift cards.
 *   line_items: list<ReturnResolutionLineItemInput>, // Return lines and quantities to cover, up to 100. Not allowed on a correction.
 *   pricing_basis?: 'original_price'|'current_price'|'merchant_agreed_price', // Required for merchant exchange and replacement requests. original_price preserves the selected units' net paid amounts using refund allocation; current_price uses catalog prices; merchant_agreed_price uses each supplied unit_price_money. Buyer requests must omit pricing_basis: replacements use original_price; exchanges use original_price when every replacement matches selected returned merchandise by variant, bundle, or product, otherwise current_price.
 *   replacement_line_items?: list<ReturnReplacementLineItemInput>, // Merchandise the buyer receives instead, up to 100. Send with `exchange` or `replacement`.
 *   resolution_type: 'refund'|'exchange'|'replacement'|'no_monetary_action'|'store_credit', // What the buyer gets for the approved quantity.
 *   return_id: string, // ID of the Return the resolution is for.
 * }
 * @phpstan-type CreateReturnResolutionPreviewRequestCorrection array{
 *   adjustments: list<ReturnResolutionAdjustmentInput>, // Fees, credits, and waivers to apply to the resolution, up to 50. When you create a resolution for return lines, Flint applies each line's policy restocking fee unless you send a restocking deduction or waiver for that line. With multiple lines, use return_line_item_id to select the fee to override.
 *   corrects_return_resolution_id: string, // ID of the settled resolution to correct. Send only with `resolution_type: correction`.
 *   expected_return_version?: int, // Optional version of the parent Return. A stale value returns VERSION_CONFLICT with the Return ID and its current version.
 *   gift_card_refund_destination?: 'original'|'new_gift_card', // Where the gift-card-paid portion would be refunded. original credits the original gift card; new_gift_card issues new gift cards. Accepted for refund, exchange, and correction, except a correction of store_credit. Omit for store_credit, replacement, and no_monetary_action. An unsupported selection returns INVALID_REQUEST with a NOT_ALLOWED detail at resolution.gift_card_refund_destination and conflicting_fields naming resolution.resolution_type. Store credit and its corrections always issue new gift cards.
 *   resolution_type: 'correction', // What the buyer gets for the approved quantity.
 *   return_id: string, // ID of the Return the resolution is for.
 * }
 * @phpstan-type CreateReturnResolutionPreviewRequest CreateReturnResolutionPreviewRequestStandard|CreateReturnResolutionPreviewRequestCorrection
 * @phpstan-type CreateReturnPreviewRequestEligibility array{
 *   eligibility: CreateReturnEligibilityPreviewRequest, // The eligibility check. Present when `mode` is `eligibility`.
 *   mode: 'eligibility', // Which preview to run.
 *   resolution?: CreateReturnResolutionPreviewRequest, // The priced resolution. Present when `mode` is `resolution`.
 * }
 * @phpstan-type CreateReturnPreviewRequestResolution array{
 *   eligibility?: CreateReturnEligibilityPreviewRequest, // The eligibility check. Present when `mode` is `eligibility`.
 *   mode: 'resolution', // Which preview to run.
 *   resolution: CreateReturnResolutionPreviewRequest, // The priced resolution. Present when `mode` is `resolution`.
 * }
 * @phpstan-type CreateReturnPreviewRequest CreateReturnPreviewRequestEligibility|CreateReturnPreviewRequestResolution
 */
final class ReturnPreviews extends \Flint\Core\Service
{
    /**
     * Create return preview
     *
     * @param CreateReturnPreviewRequest $params
     * @return \Flint\Model\CreateReturnPreviewDataEligibility|\Flint\Model\CreateReturnPreviewDataResolution
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params): \Flint\FlintObject
    {
        return $this->api->call('POST /v1/return-previews', [], $params, null);
    }
}

<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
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
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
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
 * @phpstan-type OrderEditPreviewRequest array{
 *   add_line_items?: list<CreateOrderLineItemInput>, // Lines to add after the removals, in the same shape as POST /v1/orders/{order_id}/line-items. Only lines Flint can fulfill can be added: variant, bundle, and custom lines with a delivery requirement. Added lines are priced and taxed as usual, without promotions, and don't join the order's delivery selection.
 *   charge_refunds?: list<RefundCharge>, // Charges to release. Omitting amount_money releases the charge's remaining refundable amount. Charges you don't list are unchanged.
 *   destinations?: RefundDestinations, // Where each original payment is refunded to, with the same defaults as a refund.
 *   order_id: string, // The paid order to edit.
 *   reason?: 'duplicate'|'fraudulent'|'requested_by_customer'|'defective_product'|'wrong_item_shipped'|'never_received'|'not_as_described'|'arrived_too_late'|'customer_changed_mind'|'better_price_found'|'accidental_order'|'other'|'out_of_stock', // Reason for removing the items.
 *   remove_line_items?: list<OrderEditRemovalInput>, // Original line units to remove. Each line can appear only once. Send remove_line_items, add_line_items, or both.
 * }
 */
final class OrderEditPreviews extends \Flint\Core\Service
{
    /**
     * Create order edit preview
     *
     * @param OrderEditPreviewRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params): \Flint\Model\OrderEditPreview
    {
        return $this->api->call('POST /v1/order-edit-previews', [], $params, null);
    }
}

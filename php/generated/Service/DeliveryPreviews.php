<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type DeliveryAddressInput array{
 *   city?: string, // Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   country?: string, // ISO 3166-1 alpha-2 country code.
 *   line1?: string, // Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   line2?: string, // Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   postal_code?: string, // Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   state?: string, // State, province, or region. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. State conditions read it as a subdivision of the address's country: send its code with or without the country prefix, such as NY or US-NY. In the US and Canada, the English name, such as New York, also matches. US addresses also accept the USPS military codes AA, AE, and AP. If the address country is listed by a state condition but state names no subdivision of that country, the condition cannot be decided: the method or rate is left out as cannot_calculate (invalid_buyer_input).
 * }
 * @phpstan-type DeliveryCoordinateInput array{
 *   latitude: int|float, // Latitude in degrees, from -90 to 90.
 *   longitude: int|float, // Longitude in degrees, from -180 to 180.
 * }
 * @phpstan-type DeliveryBuyerLocationInputAddress array{
 *   address: DeliveryAddressInput, // The buyer location as an address. Set only when `type` is `address`.
 *   coordinate?: DeliveryCoordinateInput, // The buyer location as a coordinate. Set only when `type` is `coordinate`.
 *   type: 'address', // Whether the buyer location is an address or a coordinate.
 * }
 * @phpstan-type DeliveryBuyerLocationInputCoordinate array{
 *   address?: DeliveryAddressInput, // The buyer location as an address. Set only when `type` is `address`.
 *   coordinate: DeliveryCoordinateInput, // The buyer location as a coordinate. Set only when `type` is `coordinate`.
 *   type: 'coordinate', // Whether the buyer location is an address or a coordinate.
 * }
 * @phpstan-type DeliveryBuyerLocationInput DeliveryBuyerLocationInputAddress|DeliveryBuyerLocationInputCoordinate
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
 * @phpstan-type CreateDeliveryOptionsPreviewRequest array{
 *   buyer_location?: DeliveryBuyerLocationInput, // Buyer location used to evaluate pickup and local delivery availability.
 *   currency: string, // ISO 4217 currency code.
 *   delivery_method_ids?: list<string>, // Delivery methods to evaluate. When omitted, uses settings.checkout.default_delivery_methods, or no methods when the default resolves to none.
 *   destination_address?: DeliveryAddressInput, // Destination address used to evaluate shipment and local delivery options.
 *   inventory_routing_source?: InventoryRoutingSourceInput, // Where the preview allocates tracked stock: a fixed Location, the current revision of an allocation policy, or one policy revision. Required when any line item tracks inventory.
 *   line_items: list<CreateOrderLineItemInput>, // Items to evaluate delivery for, from 1 to 100.
 *   mode: 'delivery_options', // The delivery question this preview answers. - `delivery_options`: Evaluates delivery methods and prices for the supplied items and buyer location.
 *   pickup_location_id?: string, // ID of the Location at which to price pickup methods.
 * }
 * @phpstan-type DeliveryPickupAvailabilityMaximumDistanceRequest array{
 *   unit: 'meter'|'kilometer'|'mile', // Unit of `value`.
 *   value: int|float, // Maximum distance from the buyer location, greater than zero, in the selected unit.
 * }
 * @phpstan-type CreateDeliveryPickupLocationsPreviewRequest array{
 *   buyer_location?: DeliveryBuyerLocationInput, // Buyer location to measure pickup distance from. Locations are ordered nearest first when it is set.
 *   checkout_session_id: string, // Checkout session whose pickup locations to evaluate. Checkout credentials must identify their own session.
 *   maximum_distance?: DeliveryPickupAvailabilityMaximumDistanceRequest, // Farthest a pickup Location can be from the buyer location. Omit it to apply no limit.
 *   mode: 'pickup_locations', // The delivery question this preview answers. - `pickup_locations`: Lists the checkout session's pickup locations and whether each can supply its items.
 * }
 * @phpstan-type CreateDeliveryPreviewRequest CreateDeliveryOptionsPreviewRequest|CreateDeliveryPickupLocationsPreviewRequest
 */
final class DeliveryPreviews extends \Flint\Core\Service
{
    /**
     * Create delivery preview
     *
     * @param CreateDeliveryPreviewRequest $params
     * @return \Flint\Model\DeliveryPreview|\Flint\Model\DeliveryPickupAvailability
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params): \Flint\FlintObject
    {
        return $this->api->call('POST /v1/delivery-previews', [], $params, null);
    }
}

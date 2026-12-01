[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariable

A line item on a payment link.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `allow_quantity_adjustment` | Optional | boolean | Whether the buyer can change the quantity in checkout. |
| `allow_unit_price_adjustment` | Required | boolean | Whether the buyer sets the unit price. Only `custom_variable` lines allow it. Values: `true`. |
| `bundle_id` | Optional | string | ID of the catalog bundle a `bundle` line sells. |
| `default_variant_id` | Optional | string | Variant selected when the page opens and used at resolve when the buyer omits a selection. Must be in variant_ids. Omit it to require a buyer selection. pattern: `^var_[0-9A-HJKMNP-TV-Z]{26}$`. |
| `description` | Optional | string | Description of an ad hoc line item. |
| `inventory_availability` | Optional | [PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableInventoryAvailability](../models/PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableInventoryAvailability.md#paymentlinkupdatedinstalledmerchantseventdataobjectlineitemsitemcustomvariableinventoryavailability) | Current stock in purchase units for a fixed variant or bundle on merchant reads. Omitted for event tiers, ad hoc and variant choice lines, and when stock could not be read. Routed inventory and license key stock for one order line, computed at read time. Reads hold no stock. `inventory_availability`: [field definitions](../models/PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariable.md#paymentlinkupdatedinstalledmerchantseventdataobjectlineitemsitemcustomvariableinventory_availability). |
| `is_catalog_item_unavailable` | Required | boolean | True when the referenced variant or bundle cannot be sold, or no listed variant in variant_ids can be sold in the line currency. Always false on ad hoc line items. |
| `is_sold_out` | Optional | boolean | True when event capacity or catalog stock cannot supply the line minimum. For a choice line, true when every offered variant is sold out. |
| `key` | Optional | string | Keys the resolve override maps. Stable line item key used in checkout overrides. Must not have leading or trailing whitespace. Assigned as line_item_1, line_item_2, and so on when omitted, skipping numbers already used by explicit keys; retained for an existing line item when omitted on update. |
| `max_quantity` | Optional | integer | Whole-number quantity; fractional quantities are not supported. Format: `int32`. |
| `max_total_quantity` | Optional | integer | Optional whole-number admission capacity across all orders for an event tier; fractional quantities are not supported. Must be at least 1 and cannot exceed event_config.max_total_quantity when the event is capped. Omit for no tier cap; omitting it in a line_items replacement removes an existing cap. Format: `int32`. minimum: `1`. |
| `max_unit_price_money` | Optional | [PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableMaxUnitPriceMoney](../models/PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableMaxUnitPriceMoney.md#paymentlinkupdatedinstalledmerchantseventdataobjectlineitemsitemcustomvariablemaxunitpricemoney) | Highest unit price the buyer can enter when `allow_unit_price_adjustment` is true. Must be greater than zero and greater than or equal to min_unit_price_money. Omit for no maximum. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `min_quantity` | Optional | integer | Whole-number quantity; fractional quantities are not supported. Format: `int32`. |
| `min_unit_price_money` | Optional | [PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableMinUnitPriceMoney](../models/PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableMinUnitPriceMoney.md#paymentlinkupdatedinstalledmerchantseventdataobjectlineitemsitemcustomvariableminunitpricemoney) | Lowest unit price the buyer can enter when `allow_unit_price_adjustment` is true. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `name` | Required | string | Name of an ad hoc line item. Catalog lines take the catalog name. |
| `payment_link_line_item_id` | Required | string | Unique identifier for this payment link line item, prefixed `plli_`. |
| `product_id` | Optional | string | Parent catalog context only. The product that the variants in variant_ids belong to. Present only on buyer choice lines; refused on input. |
| `product_type` | Required | (string or null) or null | Values: `"physical"`, `"service"`, `"fee"`, `"digital"`, `"gift_card"`, `null`. `product_type`: [declared alternatives](../models/PaymentLinkLineItemsItemBundle.md#paymentlinklineitemsitembundleproduct_type). |
| `quantity` | Required | integer | Whole-number quantity; fractional quantities are not supported. Format: `int32`. |
| `remaining_quantity` | Optional | integer | For an event tier, the whole number of admissions left after sales and payment holds, limited by both the tier and event caps. Omitted when neither cap applies. The count uses whole admissions because fractional quantities are not supported. Format: `int32`. |
| `resolved_name` | Optional | string | Current catalog name of the referenced variant or bundle, or the product name for variant_ids lines. A variant reads as the product name, plus the variant name when the variant is a named option combination. This is the catalog value at read time, not a stored snapshot: checkout resolves it again when a buyer opens the link. Absent on ad-hoc line items and when the catalog object no longer exists. |
| `resolved_price_range` | Optional | [PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableResolvedPriceRange](../models/PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableResolvedPriceRange.md#paymentlinkupdatedinstalledmerchantseventdataobjectlineitemsitemcustomvariableresolvedpricerange) | Current lowest and highest catalog unit prices among listed variants that can be sold in the line currency. Computed at read time, not stored. Omitted when no listed variant can be sold. The lowest and highest unit prices across a product's variants. `resolved_price_range`: [field definitions](../models/PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariable.md#paymentlinkupdatedinstalledmerchantseventdataobjectlineitemsitemcustomvariableresolved_price_range). |
| `resolved_unit_price_money` | Optional | [PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableResolvedUnitPriceMoney](../models/PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableResolvedUnitPriceMoney.md#paymentlinkupdatedinstalledmerchantseventdataobjectlineitemsitemcustomvariableresolvedunitpricemoney) | Current catalog unit price of the referenced variant or bundle. For a fixed variant this is the base price that applies below the first quantity price break. This is the catalog value at read time, not a stored snapshot: checkout resolves the price again when a buyer opens the link, so the amount a buyer pays can differ. Absent on ad-hoc line items, variant_ids lines, and when the catalog object no longer exists. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `suggested_unit_price_money_options` | Optional | Array of ([PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableSuggestedUnitPriceMoneyOptionsItem](../models/PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableSuggestedUnitPriceMoneyOptionsItem.md#paymentlinkupdatedinstalledmerchantseventdataobjectlineitemsitemcustomvariablesuggestedunitpricemoneyoptionsitem) and [MoneyValue](../models/MoneyValue.md#moneyvalue)) | Unit prices offered as one-tap choices when the buyer sets the price. Use the same currency for the price, bounds, and suggested prices. |
| `tax` | Optional | [PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableTax](../models/PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableTax.md#paymentlinkupdatedinstalledmerchantseventdataobjectlineitemsitemcustomvariabletax) | Tax settings for an ad hoc line item. Catalog lines use the catalog's. A line item's tax category and whether it is taxable. |
| `type` | Required | string | How the line item is defined. Values: `"custom_variable"`. |
| `unit_price_money` | Optional | [PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableUnitPriceMoney](../models/PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariableUnitPriceMoney.md#paymentlinkupdatedinstalledmerchantseventdataobjectlineitemsitemcustomvariableunitpricemoney) | Price of one unit of a `custom_fixed` line item. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `variant_id` | Optional | string | ID of the catalog variant a `variant` line sells. |
| `variant_ids` | Optional | Array of string | Variant IDs buyers may choose from, in the order offered. Contains 1 to 100 unique, active, sellable variants of one product in one currency. Available only on standard payment links. Mutually exclusive with variant_id, bundle_id, and ad hoc line item fields. minItems: `1`. maxItems: `100`. uniqueItems: `true`. Items: pattern: `^var_[0-9A-HJKMNP-TV-Z]{26}$`. |

### PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariable.inventory_availability

Current stock in purchase units for a fixed variant or bundle on merchant reads. Omitted for event tiers, ad hoc and variant choice lines, and when stock could not be read. Routed inventory and license key stock for one order line, computed at read time. Reads hold no stock.

Field definitions: [shared fields](BundleResponse.md#bundleresponsedatainventory_availability).

### PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariable.inventory_availability.inventory_routing_source

Declared alternatives: [BundleResponse.data.inventory_availability.inventory_routing_source](../models/BundleResponse.md#bundleresponsedatainventory_availabilityinventory_routing_source).

### PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariable.product_type

Declared alternatives: [PaymentLinkLineItemsItemBundle.product_type](../models/PaymentLinkLineItemsItemBundle.md#paymentlinklineitemsitembundleproduct_type).

### PaymentLinkUpdatedInstalledMerchantsEventDataObjectLineItemsItemCustomVariable.resolved_price_range

Current lowest and highest catalog unit prices among listed variants that can be sold in the line currency. Computed at read time, not stored. Omitted when no listed variant can be sold. The lowest and highest unit prices across a product's variants.

Field definitions: [shared fields](ProductPriceRange.md#productpricerange).


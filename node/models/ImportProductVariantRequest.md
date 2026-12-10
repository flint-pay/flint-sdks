[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ImportProductVariantRequest

A variant to create during a product import, with optional opening stock.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `barcode` | Optional | string | Barcode assigned to this sellable item. minLength: `1`. maxLength: `100`. |
| `compare_at_price_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) or null | Optional reference unit price for sale display. Must use the same currency and be strictly greater than unit_price_money. Omit or send null for none. `compare_at_price_money`: [declared alternatives](../models/ImportProductVariantRequest.md#importproductvariantrequestcompare_at_price_money). |
| `delivery_profile_id` | Optional | string | Delivery profile to assign. Digital and service products require requirement required, resolution_mode manual, and allowed_types exactly [digital] or [service], matching the product type. Omit it to leave delivery not_applicable with no delivery requirement; digital and service products never use a default. Physical products retain their default profile behavior. Fees and gift cards reject profiles. minLength: `1`. Example: `"dprof_01KEZF7C0020J13FQYNY9854R0"`. |
| `digital_delivery_url` | Optional | string or null | HTTPS link buyers receive once their order is paid. Omit or send null for no link. Format: `uri`. minLength: `1`. maxLength: `2048`. Example: `"https://downloads.example.com/guide.pdf"`. |
| `external_reference_id` | Optional | string | Caller-owned identifier for this resource in an external system. minLength: `1`. maxLength: `255`. Example: `"warehouse-1842"`. |
| `gift_card_configuration` | Optional | [GiftCardProductConfiguration](../models/GiftCardProductConfiguration.md#giftcardproductconfiguration) | Only valid for product_type gift_card. Omission creates a fixed denomination at unit_price_money. Discounted pricing requires an explicit face_value_money and price_mode discounted. Gift card settings on a product variant: its `face_value_money`, price mode (face value or discounted), and bounds for custom amounts. `gift_card_configuration`: [field definitions](../models/ImportProductVariantRequest.md#importproductvariantrequestgift_card_configuration). |
| `images` | Optional | Array of [ImageRequest](../models/ImageRequest.md#imagerequest) | The complete desired gallery in display order. The first image is primary. Send [] to clear the gallery. minItems: `0`. maxItems: `8`. |
| `inventory_item` | Optional | [InventoryItemCreateRequest](../models/InventoryItemCreateRequest.md#inventoryitemcreaterequest) | New inventory item to create and track for this variant. Send either inventory_item or inventory_item_id. Inventory item details you supply when creating an inventory item for a product variant: `name`, `sku`, `barcode`, and metadata. |
| `inventory_item_id` | Optional | string | Identifier of an existing inventory item to track for this variant. Send either inventory_item_id or inventory_item. minLength: `1`. Example: `"invi_01KEZF7C00A6YEM25MTHW2MPZY"`. |
| `license_key_configuration` | Optional | [LicenseKeyConfigurationRequest](../models/LicenseKeyConfigurationRequest.md#licensekeyconfigurationrequest) or null | Replaced as a whole. Send every field you want to keep. Supported on physical, digital, and service products. Payment triggers issuance for one-time orders, independent of delivery. Subscription plans accept generated keys. A pool variant can also track an inventory item. Both sources must have stock for checkout. Send null to clear the setting. Omission preserves it on update. |
| `line_item_tax_category` | Optional | string | Flint line-item tax category to store. Omit for a digital product to store digital_goods; explicit categories are preserved. For other product types, omission uses the merchant default. Values: [12 declared values](#importproductvariantrequest-line_item_tax_category-values). |
| `metadata` | Optional | [MetadataMap](../models/MetadataMap.md#metadatamap) | Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. Caller-owned key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs. Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys starting with flint_ are reserved for Flint. maxProperties: `50`. Map values: minLength: `1`. maxLength: `4096`. `metadata`: [field definitions](../models/CreateBundleRequest.md#createbundlerequestmetadata). |
| `modifier_set_id` | Optional | string or null | Attached modifier set. Send null on update to remove it. minLength: `1`. Example: `"ms_01KEZF7C007EWZVVFAWVJJM8NR"`. |
| `name` | Optional | string | Variant name that distinguishes it from the product's other variants. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. maxLength: `255`. |
| `opening_stock` | Optional | Array of [ImportOpeningStockRequest](../models/ImportOpeningStockRequest.md#importopeningstockrequest) | Opening quantities at up to 20 distinct Locations. Requires inline inventory_item and inventory write access. maxItems: `20`. |
| `position` | Optional | integer | Display order among the product's variants, starting at zero. When omitted in the variants array on product create, defaults to the variant's array index. For default_variant, defaults to zero. When creating a variant separately, defaults to the highest position among the product's variants plus one, or zero for the first variant. Format: `int32`. |
| `quantity_price_breaks` | Optional | Array of [QuantityPriceBreak](../models/QuantityPriceBreak.md#quantitypricebreak) | Up to 10 quantity price breaks. Omit the field or send [] for none. Each minimum_quantity is at least 2 and strictly increases. Each unit price is positive, strictly decreases from the previous price starting with the base unit price, and uses the base price's currency. Gift card variants reject a nonempty array. null is invalid. maxItems: `10`. `quantity_price_breaks[]`: [field definitions](../models/ImportProductVariantRequest.md#importproductvariantrequestquantity_price_breaks). |
| `release_date` | Optional | string or null | Calendar release date in YYYY-MM-DD format. Omit or send null for no release date. Lines created before this date in the merchant timezone are pre-orders. Format: `date`. minLength: `1`. Example: `"2026-08-02"`. |
| `selected_options` | Optional | Array of [ProductVariantSelectedOptionRequest](../models/ProductVariantSelectedOptionRequest.md#productvariantselectedoptionrequest) | Option name and value selections for this variant. When present on an update, replaces the entire selection. Omit to leave unchanged. Select one active value for every active option. null is invalid. |
| `sku` | Optional | string | Stock keeping unit assigned to this sellable item. minLength: `1`. maxLength: `100`. |
| `status` | Optional | string | Whether the variant is active or inactive. An inactive variant cannot be sold. Default: `"active"`. Values: `"active"`, `"inactive"`. |
| `taxable` | Optional | boolean | Whether this item is subject to tax. |
| `unit_dimensions` | Optional | [Dimensions](../models/Dimensions.md#dimensions) | Per-unit measurement. Omitted when unknown. Package or item dimensions as `length`, `width`, and `height` in the given `unit`. `unit_dimensions`: [field definitions](../models/ImportProductVariantRequest.md#importproductvariantrequestunit_dimensions). |
| `unit_price_money` | Required | object | Base unit price in the currency's smallest unit. It applies below the first quantity price break. `unit_price_money`: [field definitions](../models/ImportProductVariantRequest.md#importproductvariantrequestunit_price_money). |
| `unit_weight` | Optional | [Weight](../models/Weight.md#weight) | Per-unit measurement. Omitted when unknown. A weight value in grams, kilograms, ounces, or pounds, used in delivery profile configuration. `unit_weight`: [field definitions](../models/ImportProductVariantRequest.md#importproductvariantrequestunit_weight). |

#### ImportProductVariantRequest line_item_tax_category values

- `"general"`
- `"physical_goods"`
- `"digital_goods"`
- `"software"`
- `"saas"`
- `"services"`
- `"professional_services"`
- `"food"`
- `"prepared_food"`
- `"clothing"`
- `"medical_goods"`
- `"admission"`

### ImportProductVariantRequest.compare_at_price_money

Optional reference unit price for sale display. Must use the same currency and be strictly greater than unit_price_money. Omit or send null for none.

Field definitions: [shared fields](PromotionRuleValue.md#promotionrulevalue).

### ImportProductVariantRequest.compare_at_price_money variant 1

anyOf MoneyValue: Monetary amount represented as integer minor units plus an ISO 4217 currency code..

- Required: `amount`, `currency`.

### ImportProductVariantRequest.compare_at_price_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. Optional reference unit price for sale display. Must use the same currency and be strictly greater than unit_price_money. Omit or send null for none. 

### ImportProductVariantRequest.gift_card_configuration

Only valid for product_type gift_card. Omission creates a fixed denomination at unit_price_money. Discounted pricing requires an explicit face_value_money and price_mode discounted. Gift card settings on a product variant: its `face_value_money`, price mode (face value or discounted), and bounds for custom amounts.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `custom_amount_bounds` | Optional | [GiftCardCustomAmountBounds](../models/GiftCardCustomAmountBounds.md#giftcardcustomamountbounds) | Minimum and maximum gift card values buyers can choose. Omit for a fixed denomination. The minimum and maximum amounts a buyer can choose when buying a gift card with a custom amount. `custom_amount_bounds`: [field definitions](../models/GiftCardProductConfiguration.md#giftcardproductconfiguration-variant-2custom_amount_bounds). |
| `face_value_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Gift card value issued for one unit of this variant, in the same currency as its unit price. Currency must be USD. Amount must be between 1 and 200000 minor units, inclusive. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `face_value_money`: [field definitions](../models/GiftCardProductConfiguration.md#giftcardproductconfigurationface_value_money). |
| `price_mode` | Required | string | Whether the gift card is sold at its face value or at a discounted price. Values: `"face_value"`, `"discounted"`. |

### ImportProductVariantRequest.gift_card_configuration.custom_amount_bounds

Field definitions: [GiftCardProductConfiguration variant 2.custom_amount_bounds](../models/GiftCardProductConfiguration.md#giftcardproductconfiguration-variant-2custom_amount_bounds).

### ImportProductVariantRequest.gift_card_configuration.face_value_money

Field definitions: [GiftCardProductConfiguration.face_value_money](../models/GiftCardProductConfiguration.md#giftcardproductconfigurationface_value_money).

### ImportProductVariantRequest.metadata

Field definitions: [CreateBundleRequest.metadata](../models/CreateBundleRequest.md#createbundlerequestmetadata).

### ImportProductVariantRequest.quantity_price_breaks[]

A net unit price that applies when one catalog line reaches minimum_quantity.

Field definitions: [shared fields](QuantityPriceBreak.md#quantitypricebreak).

### ImportProductVariantRequest.quantity_price_breaks[].unit_price_money

Net unit price in the base unit price's currency. Must be below the preceding price, starting with the base unit price. Variant schedules require a positive price. Customer price list schedules can use zero. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

### ImportProductVariantRequest.unit_dimensions

Per-unit measurement. Omitted when unknown. Package or item dimensions as `length`, `width`, and `height` in the given `unit`.

Field definitions: [shared fields](Dimensions.md#dimensions).

### ImportProductVariantRequest.unit_price_money

Base unit price in the currency's smallest unit. It applies below the first quantity price break.

Field definitions: [shared fields](CapturePaymentIntentRequest.md#capturepaymentintentrequestamount_money).

### ImportProductVariantRequest.unit_weight

Per-unit measurement. Omitted when unknown. A weight value in grams, kilograms, ounces, or pounds, used in delivery profile configuration.

Field definitions: [shared fields](Weight.md#weight).


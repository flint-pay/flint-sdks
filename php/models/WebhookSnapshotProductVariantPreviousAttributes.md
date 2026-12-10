[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## WebhookSnapshotProductVariantPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `barcode` | Optional | string or null | Barcode assigned to this sellable item. `barcode`: [declared alternatives](../models/BundleArchivedMerchantEventDataPreviousAttributes.md#bundlearchivedmerchanteventdatapreviousattributesbarcode). |
| `compare_at_price_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Reference unit price for sale display, in the same currency and strictly greater than unit_price_money. Null when no compare-at price is set. Does not affect charges or quantity price breaks. |
| `created_at` | Optional | string or null | When this resource was created, as an RFC3339 timestamp. `created_at`: [declared alternatives](../models/BundleArchivedMerchantEventDataPreviousAttributes.md#bundlearchivedmerchanteventdatapreviousattributescreated_at). |
| `delivery_configuration_reason` | Optional | string or null | Reason the variant's delivery configuration needs attention. Values: `"delivery_profile_missing"`, `"delivery_profile_inactive"`. `delivery_configuration_reason`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributesdelivery_configuration_reason). |
| `delivery_configuration_status` | Optional | string or null | Whether the variant's delivery configuration is ready, needs attention, or does not apply. Values: `"configured"`, `"action_required"`, `"not_applicable"`. `delivery_configuration_status`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributesdelivery_configuration_status). |
| `delivery_profile_id` | Optional | string or null | Identifier of the assigned delivery profile. Digital and service variants opt in to manual delivery with a required manual profile whose allowed_types is exactly [digital] or [service], matching the product type. Without a profile, delivery does not apply. `delivery_profile_id`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributesdelivery_profile_id). |
| `digital_delivery_url` | Optional | string or null | Link buyers receive once their order is paid, for example to a file on Google Drive, Dropbox, or your own site. Flint shows it on the hosted confirmation page, in the receipt email, and on the buyer’s order page. Flint does not host or check the file. Flint copies the link when it creates each order line. Changes affect new lines only. Null when no link is set. `digital_delivery_url`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributesdigital_delivery_url). |
| `effective_images` | Optional | Array of [ImageAttachmentPreviousAttributes](../models/ImageAttachmentPreviousAttributes.md#imageattachmentpreviousattributes) or null | Images shown for the variant: its own gallery when nonempty, otherwise the product's gallery. `effective_images`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributeseffective_images). |
| `external_reference_id` | Optional | string or null | Caller-owned identifier for this resource in an external system. `external_reference_id`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesexternal_reference_id). |
| `gift_card_configuration` | Optional | [GiftCardProductConfigurationPreviousAttributes](../models/GiftCardProductConfigurationPreviousAttributes.md#giftcardproductconfigurationpreviousattributes) or null | Gift card issuance terms. face_value_money is the reference denomination; unit_price_money is its price. Custom amounts use that price-to-value ratio, rounded to the nearest cent with ties up. |
| `images` | Optional | Array of [ImageAttachmentPreviousAttributes](../models/ImageAttachmentPreviousAttributes.md#imageattachmentpreviousattributes) or null | The variant's own images in display order. An empty gallery inherits the product's images. `images`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributesimages). |
| `inventory_availability` | Optional | [InventoryAvailabilityPreviousAttributes](../models/InventoryAvailabilityPreviousAttributes.md#inventoryavailabilitypreviousattributes) or null | Whether one order line can buy this variant now. Imported license keys draw from the pool's available keys. Generated keys have no stock limit of their own. For tracked inventory, Flint uses `settings.inventory.default_routing_source` when set or the active Location in the current environment that has had inventory allocation enabled the longest. Returned by `GET /v1/products/{product_id}/variants/{variant_id}`, `GET /v1/products/{product_id}/variants`, and variants included by `expand=variants` on product reads. Write responses and webhooks omit it. The check holds no stock, so pay can still find the stock gone. Variants that share an inventory item or pool are each evaluated alone. Check `is_available_for_sale` for the variant's sale status. Availability has no effect on `version`. |
| `inventory_item_id` | Optional | string or null | The inventory item this variant consumes. Present exactly when inventory_tracking is tracked. Several variants may share one inventory item. `inventory_item_id`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributesinventory_item_id). |
| `inventory_tracking` | Optional | string or null | Whether sales of this variant consume an inventory item. Values: `"not_tracked"`, `"tracked"`. `inventory_tracking`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributesinventory_tracking). |
| `is_available_for_sale` | Optional | boolean or null | Whether the variant and its product are both active. Stock isn't considered; `inventory_availability` reports it on reads. `is_available_for_sale`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributesis_available_for_sale). |
| `is_inheriting_product_images` | Optional | boolean or null | Whether effective_images comes from the product's gallery because this variant's gallery is empty. `is_inheriting_product_images`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributesis_inheriting_product_images). |
| `license_key_configuration` | Optional | (object and Alternative shapes (see declared variants) or null) or null | License key terms. Null when the variant has no license key setting. Replaced as a whole. Send every field you want to keep. Supported on physical, digital, and service products. Payment triggers issuance for one-time orders, independent of delivery. Subscription plans accept generated keys. A pool variant can also track an inventory item. Both sources must have stock for checkout. Send null to clear the setting. Omission preserves it on update. `license_key_configuration`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributeslicense_key_configuration). |
| `line_item_tax_category` | Optional | string or null | Stored Flint line-item tax category. New digital-product variants default to digital_goods when omitted. The stored value remains editable. Unset uses the merchant default. Values: [12 declared values](#webhooksnapshotproductvariantpreviousattributes-line_item_tax_category-values). `line_item_tax_category`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributesline_item_tax_category). |
| `merchant_id` | Optional | string or null | Identifier of the merchant that owns this resource. `merchant_id`: [declared alternatives](../models/BundleArchivedMerchantEventDataPreviousAttributes.md#bundlearchivedmerchanteventdatapreviousattributesmerchant_id). |
| `metadata` | Optional | Map of string or null | Caller-owned metadata stored on this resource. `metadata`: [declared alternatives](../models/BundleArchivedMerchantEventDataPreviousAttributes.md#bundlearchivedmerchanteventdatapreviousattributesmetadata). |
| `modifier_set` | Optional | [ModifierSetPreviousAttributes](../models/ModifierSetPreviousAttributes.md#modifiersetpreviousattributes) or null | Attached modifier set, included when expand=modifier_set is requested. Requires commerce.catalog.read in addition to the resource's read scope. Present only when `expand` includes `modifier_set`; `null` when expanded and there is no related modifier set. Also included when `expand` includes `variants.modifier_set`. `modifier_set`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributesmodifier_set). |
| `modifier_set_id` | Optional | string or null | ID of the modifier set attached to the variant. `null` when no modifier set is attached. `modifier_set_id`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributesmodifier_set_id). |
| `name` | Optional | string or null | Variant name that distinguishes it from the product's other variants. `name`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributesname). |
| `position` | Optional | integer or null | Display order among the product's variants, starting at zero. `position`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributesposition). |
| `product_id` | Optional | string or null | Identifier of the product this variant belongs to. `product_id`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributesproduct_id). |
| `quantity_price_breaks` | Optional | Array of [QuantityPriceBreakPreviousAttributes](../models/QuantityPriceBreakPreviousAttributes.md#quantitypricebreakpreviousattributes) or null | Net unit prices in ascending minimum_quantity order. The largest minimum not above the line quantity applies; otherwise the base unit price applies. Empty when no breaks are configured. Gift card variants have no breaks. `quantity_price_breaks`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributesquantity_price_breaks). |
| `release_date` | Optional | string or null | Calendar release date in YYYY-MM-DD format. Null when no release date is set. Lines created while this date is after today in the merchant timezone are pre-orders. Existing order lines keep their release date. `release_date`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributesrelease_date). |
| `selected_options` | Optional | Array of [SelectedProductOptionPreviousAttributes](../models/SelectedProductOptionPreviousAttributes.md#selectedproductoptionpreviousattributes) or null | Always present. Empty collections are returned as []. `selected_options`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributesselected_options). |
| `sku` | Optional | string or null | Stock keeping unit assigned to this sellable item. `sku`: [declared alternatives](../models/BundleArchivedMerchantEventDataPreviousAttributes.md#bundlearchivedmerchanteventdatapreviousattributessku). |
| `status` | Optional | string or null | Variant lifecycle status. Archived variants remain readable and cannot be edited. Values: `"active"`, `"inactive"`, `"archived"`. `status`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributesstatus). |
| `taxable` | Optional | boolean or null | Whether this item is subject to tax. `taxable`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributestaxable). |
| `unit_dimensions` | Optional | [DimensionsPreviousAttributes](../models/DimensionsPreviousAttributes.md#dimensionspreviousattributes) or null | Per-unit measurement. Omitted when unknown. |
| `unit_price_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | Base unit price before quantity price breaks, in the currency's smallest unit. |
| `unit_weight` | Optional | [WeightPreviousAttributes](../models/WeightPreviousAttributes.md#weightpreviousattributes) or null | Per-unit measurement. Omitted when unknown. |
| `updated_at` | Optional | string or null | When this resource last changed, as an RFC3339 timestamp. `updated_at`: [declared alternatives](../models/BundleArchivedMerchantEventDataPreviousAttributes.md#bundlearchivedmerchanteventdatapreviousattributesupdated_at). |
| `variant_id` | Optional | string or null | Stable identifier of the product variant. `variant_id`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributesvariant_id). |
| `version` | Optional | integer or null | Current resource version. Send it as expected_version to reject a write if the resource has changed. `version`: [declared alternatives](../models/BundleArchivedMerchantEventDataPreviousAttributes.md#bundlearchivedmerchanteventdatapreviousattributesversion). |

#### WebhookSnapshotProductVariantPreviousAttributes line_item_tax_category values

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

### WebhookSnapshotProductVariantPreviousAttributes.barcode

Declared alternatives: [BundleArchivedMerchantEventDataPreviousAttributes.barcode](../models/BundleArchivedMerchantEventDataPreviousAttributes.md#bundlearchivedmerchanteventdatapreviousattributesbarcode).

### WebhookSnapshotProductVariantPreviousAttributes.created_at

Declared alternatives: [BundleArchivedMerchantEventDataPreviousAttributes.created_at](../models/BundleArchivedMerchantEventDataPreviousAttributes.md#bundlearchivedmerchanteventdatapreviousattributescreated_at).

### WebhookSnapshotProductVariantPreviousAttributes.delivery_configuration_reason

### WebhookSnapshotProductVariantPreviousAttributes.delivery_configuration_reason variant 1

anyOf variant 1: Reason the variant's delivery configuration needs attention..

- Value shape: string. Reason the variant's delivery configuration needs attention. Values: `"delivery_profile_missing"`, `"delivery_profile_inactive"`.

### WebhookSnapshotProductVariantPreviousAttributes.delivery_configuration_reason variant 2

anyOf variant 2.

- Value shape: null. Reason the variant's delivery configuration needs attention. 

### WebhookSnapshotProductVariantPreviousAttributes.delivery_configuration_status

### WebhookSnapshotProductVariantPreviousAttributes.delivery_configuration_status variant 1

anyOf variant 1: Whether the variant's delivery configuration is ready, needs attention, or does not apply..

- Value shape: string. Whether the variant's delivery configuration is ready, needs attention, or does not apply. Values: `"configured"`, `"action_required"`, `"not_applicable"`.

### WebhookSnapshotProductVariantPreviousAttributes.delivery_configuration_status variant 2

anyOf variant 2.

- Value shape: null. Whether the variant's delivery configuration is ready, needs attention, or does not apply. 

### WebhookSnapshotProductVariantPreviousAttributes.delivery_profile_id

### WebhookSnapshotProductVariantPreviousAttributes.delivery_profile_id variant 1

anyOf variant 1: Identifier of the assigned delivery profile. Digital and service variants opt in to manual delivery with a required manual profile whose allowed_types is exactly [digital] or [service], matching the product type. Without a profile, delivery does not apply..

- Value shape: string. Identifier of the assigned delivery profile. Digital and service variants opt in to manual delivery with a required manual profile whose allowed_types is exactly [digital] or [service], matching the product type. Without a profile, delivery does not apply. 

### WebhookSnapshotProductVariantPreviousAttributes.delivery_profile_id variant 2

anyOf variant 2.

- Value shape: null. Identifier of the assigned delivery profile. Digital and service variants opt in to manual delivery with a required manual profile whose allowed_types is exactly [digital] or [service], matching the product type. Without a profile, delivery does not apply. 

### WebhookSnapshotProductVariantPreviousAttributes.digital_delivery_url

### WebhookSnapshotProductVariantPreviousAttributes.digital_delivery_url variant 1

anyOf variant 1: Link buyers receive once their order is paid, for example to a file on Google Drive, Dropbox, or your own site. Flint shows it on the hosted confirmation page, in the receipt email, and on the buyer’s order page. Flint does not host or check the file. Flint copies the link when it creates each order line. Changes affect new lines only. Null when no link is set..

- Value shape: string. Link buyers receive once their order is paid, for example to a file on Google Drive, Dropbox, or your own site. Flint shows it on the hosted confirmation page, in the receipt email, and on the buyer’s order page. Flint does not host or check the file. Flint copies the link when it creates each order line. Changes affect new lines only. Null when no link is set. Link buyers receive once their order is paid, for example to a file on Google Drive, Dropbox, or your own site. Flint shows it on the hosted confirmation page, in the receipt email, and on the buyer’s order page. Flint does not host or check the file. Flint copies the link when it creates each order line. Changes affect new lines only. Null when no link is set. Format: `uri`. maxLength: `2048`. 

### WebhookSnapshotProductVariantPreviousAttributes.digital_delivery_url variant 2

anyOf variant 2.

- Value shape: null. Link buyers receive once their order is paid, for example to a file on Google Drive, Dropbox, or your own site. Flint shows it on the hosted confirmation page, in the receipt email, and on the buyer’s order page. Flint does not host or check the file. Flint copies the link when it creates each order line. Changes affect new lines only. Null when no link is set. 

### WebhookSnapshotProductVariantPreviousAttributes.effective_images

### WebhookSnapshotProductVariantPreviousAttributes.effective_images variant 1

anyOf variant 1: Images shown for the variant: its own gallery when nonempty, otherwise the product's gallery..

- Value shape: Array of [ImageAttachmentPreviousAttributes](../models/ImageAttachmentPreviousAttributes.md#imageattachmentpreviousattributes). Images shown for the variant: its own gallery when nonempty, otherwise the product's gallery. 

### WebhookSnapshotProductVariantPreviousAttributes.effective_images variant 2

anyOf variant 2.

- Value shape: null. Images shown for the variant: its own gallery when nonempty, otherwise the product's gallery. 

### WebhookSnapshotProductVariantPreviousAttributes.effective_images variant 1.[] fields 1

Field definitions: [BundleArchivedMerchantEventDataPreviousAttributes.images variant 1.[] fields 1](../models/BundleArchivedMerchantEventDataPreviousAttributes.md#bundlearchivedmerchanteventdatapreviousattributesimages-variant-1-fields-1).

### WebhookSnapshotProductVariantPreviousAttributes.external_reference_id

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.external_reference_id](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesexternal_reference_id).

### WebhookSnapshotProductVariantPreviousAttributes.images

### WebhookSnapshotProductVariantPreviousAttributes.images variant 1

anyOf variant 1: The variant's own images in display order. An empty gallery inherits the product's images..

- Value shape: Array of [ImageAttachmentPreviousAttributes](../models/ImageAttachmentPreviousAttributes.md#imageattachmentpreviousattributes). The variant's own images in display order. An empty gallery inherits the product's images. 

### WebhookSnapshotProductVariantPreviousAttributes.images variant 2

anyOf variant 2.

- Value shape: null. The variant's own images in display order. An empty gallery inherits the product's images. 

### WebhookSnapshotProductVariantPreviousAttributes.images variant 1.[] fields 1

Field definitions: [BundleArchivedMerchantEventDataPreviousAttributes.images variant 1.[] fields 1](../models/BundleArchivedMerchantEventDataPreviousAttributes.md#bundlearchivedmerchanteventdatapreviousattributesimages-variant-1-fields-1).

### WebhookSnapshotProductVariantPreviousAttributes.inventory_item_id

### WebhookSnapshotProductVariantPreviousAttributes.inventory_item_id variant 1

anyOf variant 1: The inventory item this variant consumes. Present exactly when inventory_tracking is tracked. Several variants may share one inventory item..

- Value shape: string. The inventory item this variant consumes. Present exactly when inventory_tracking is tracked. Several variants may share one inventory item. 

### WebhookSnapshotProductVariantPreviousAttributes.inventory_item_id variant 2

anyOf variant 2.

- Value shape: null. The inventory item this variant consumes. Present exactly when inventory_tracking is tracked. Several variants may share one inventory item. 

### WebhookSnapshotProductVariantPreviousAttributes.inventory_tracking

### WebhookSnapshotProductVariantPreviousAttributes.inventory_tracking variant 1

anyOf variant 1: Whether sales of this variant consume an inventory item..

- Value shape: string. Whether sales of this variant consume an inventory item. Values: `"not_tracked"`, `"tracked"`.

### WebhookSnapshotProductVariantPreviousAttributes.inventory_tracking variant 2

anyOf variant 2.

- Value shape: null. Whether sales of this variant consume an inventory item. 

### WebhookSnapshotProductVariantPreviousAttributes.is_available_for_sale

### WebhookSnapshotProductVariantPreviousAttributes.is_available_for_sale variant 1

anyOf variant 1: Whether the variant and its product are both active. Stock isn't considered; `inventory_availability` reports it on reads..

- Value shape: boolean. Whether the variant and its product are both active. Stock isn't considered; `inventory_availability` reports it on reads. 

### WebhookSnapshotProductVariantPreviousAttributes.is_available_for_sale variant 2

anyOf variant 2.

- Value shape: null. Whether the variant and its product are both active. Stock isn't considered; `inventory_availability` reports it on reads. 

### WebhookSnapshotProductVariantPreviousAttributes.is_inheriting_product_images

### WebhookSnapshotProductVariantPreviousAttributes.is_inheriting_product_images variant 1

anyOf variant 1: Whether effective_images comes from the product's gallery because this variant's gallery is empty..

- Value shape: boolean. Whether effective_images comes from the product's gallery because this variant's gallery is empty. 

### WebhookSnapshotProductVariantPreviousAttributes.is_inheriting_product_images variant 2

anyOf variant 2.

- Value shape: null. Whether effective_images comes from the product's gallery because this variant's gallery is empty. 

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration

License key terms. Null when the variant has no license key setting. Replaced as a whole. Send every field you want to keep. Supported on physical, digital, and service products. Payment triggers issuance for one-time orders, independent of delivery. Subscription plans accept generated keys. A pool variant can also track an inventory item. Both sources must have stock for checkout. Send null to clear the setting. Omission preserves it on update.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `activation_limit` | Conditional | integer or null | Maximum active devices per key. Null when activations are unlimited. `activation_limit`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributeslicense_key_configuration-variant-1activation_limit). |
| `email_delivery_enabled` | Conditional | boolean or null | Whether Flint emails keys to the buyer. Defaults to true. `email_delivery_enabled`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributeslicense_key_configuration-variant-1email_delivery_enabled). |
| `key_prefix` | Conditional | string or null | Prefix shown before each generated key. Null when no prefix is configured. `key_prefix`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributeslicense_key_configuration-variant-1key_prefix). |
| `license_key_pool_id` | Conditional | string or null | Active pool in this merchant and environment. Required when source is pool. `license_key_pool_id`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributeslicense_key_configuration-variant-1license_key_pool_id). |
| `source` | Conditional | (string or null) | Source of the license keys. Values: `"generated"`, `"pool"`. `source`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributeslicense_key_configuration-variant-1source), [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributeslicense_key_configuration-variant-2source). |
| `validity_period_days` | Conditional | integer or null | Days until expiry, counted from when Flint issues a generated key or assigns a pool key. Null when keys do not expire. `validity_period_days`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributeslicense_key_configuration-variant-1validity_period_days). |

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 1: `source` = `"generated"`

anyOf variant 1: License key terms. Null when the variant has no license key setting. Replaced as a whole. Send every field you want to keep. Supported on physical, digital, and service products. Payment triggers issuance for one-time orders, independent of delivery. Subscription plans accept generated keys. A pool variant can also track an inventory item. Both sources must have stock for checkout. Send null to clear the setting. Omission preserves it on update.; anyOf LicenseKeyConfigurationPreviousAttributes; anyOf GeneratedLicenseKeyConfigurationPreviousAttributes.

- Optional: `activation_limit`, `email_delivery_enabled`, `key_prefix`, `license_key_pool_id`, `source`, `validity_period_days`.
- Constraints for `source`: Values: `"generated"`.

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 2: `source` = `"pool"`

anyOf variant 1: License key terms. Null when the variant has no license key setting. Replaced as a whole. Send every field you want to keep. Supported on physical, digital, and service products. Payment triggers issuance for one-time orders, independent of delivery. Subscription plans accept generated keys. A pool variant can also track an inventory item. Both sources must have stock for checkout. Send null to clear the setting. Omission preserves it on update.; anyOf LicenseKeyConfigurationPreviousAttributes; anyOf PoolLicenseKeyConfigurationPreviousAttributes.

- Optional: `activation_limit`, `email_delivery_enabled`, `key_prefix`, `license_key_pool_id`, `source`, `validity_period_days`.
- Constraints for `source`: Values: `"pool"`.

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 3, 4

anyOf variant 1: License key terms. Null when the variant has no license key setting. Replaced as a whole. Send every field you want to keep. Supported on physical, digital, and service products. Payment triggers issuance for one-time orders, independent of delivery. Subscription plans accept generated keys. A pool variant can also track an inventory item. Both sources must have stock for checkout. Send null to clear the setting. Omission preserves it on update.; anyOf variant 2; anyOf variant 2.

- Undeclared: `activation_limit`, `email_delivery_enabled`, `key_prefix`, `license_key_pool_id`, `source`, `validity_period_days`.
- Value shape: null. License key terms. Null when the variant has no license key setting. Replaced as a whole. Send every field you want to keep. Supported on physical, digital, and service products. Payment triggers issuance for one-time orders, independent of delivery. Subscription plans accept generated keys. A pool variant can also track an inventory item. Both sources must have stock for checkout. Send null to clear the setting. Omission preserves it on update. 

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 1.activation_limit

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 1.activation_limit variant 1

anyOf variant 1: Maximum active devices per key. Null when activations are unlimited..

- Value shape: integer. Maximum active devices per key. Null when activations are unlimited. Maximum active devices per key. Null when activations are unlimited. Format: `int32`. minimum: `1`. maximum: `10000`. 

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 1.activation_limit variant 2

anyOf variant 2.

- Value shape: null. Maximum active devices per key. Null when activations are unlimited. 

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 1.email_delivery_enabled

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 1.email_delivery_enabled variant 1

anyOf variant 1: Whether Flint emails keys to the buyer. Defaults to true..

- Value shape: boolean. Whether Flint emails keys to the buyer. Defaults to true. Whether Flint emails keys to the buyer. Defaults to true. Default: `true`. 

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 1.email_delivery_enabled variant 2

anyOf variant 2.

- Value shape: null. Whether Flint emails keys to the buyer. Defaults to true. 

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 1.key_prefix

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 1.key_prefix variant 1

anyOf variant 1: Prefix shown before each generated key. Null when no prefix is configured..

- Value shape: string. Prefix shown before each generated key. Null when no prefix is configured. Prefix shown before each generated key. Null when no prefix is configured. minLength: `2`. maxLength: `8`. pattern: `^[A-Z0-9]{2,8}$`. 

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 1.key_prefix variant 2

anyOf variant 2.

- Value shape: null. Prefix shown before each generated key. Null when no prefix is configured. 

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 1.license_key_pool_id

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 1.license_key_pool_id variant 1

anyOf variant 1: Active pool in this merchant and environment. Required when source is pool..

- Value shape: string. Active pool in this merchant and environment. Required when source is pool. Active pool in this merchant and environment. Required when source is pool. pattern: `^lkp_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"lkp_01KEZF7C00AQV1X2DPWG2NXS7H"`. 

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 1.license_key_pool_id variant 2

anyOf variant 2.

- Value shape: null. Active pool in this merchant and environment. Required when source is pool. 

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 1.source

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 1.source variant 1

anyOf group 1 variant 1: Source of the license keys..

- Value shape: string. Source of the license keys. Values: `"generated"`, `"pool"`.

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 1.source variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. Source of the license keys. 

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 1.source variant 3

anyOf group 2 variant 1: Source of the license keys..

- Value shape: string. Source of the license keys. Values: `"generated"`.

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 1.validity_period_days

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 1.validity_period_days variant 1

anyOf variant 1: Days until expiry, counted from when Flint issues a generated key or assigns a pool key. Null when keys do not expire..

- Value shape: integer. Days until expiry, counted from when Flint issues a generated key or assigns a pool key. Null when keys do not expire. Days until expiry, counted from when Flint issues a generated key or assigns a pool key. Null when keys do not expire. Format: `int32`. minimum: `1`. maximum: `36500`. 

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 1.validity_period_days variant 2

anyOf variant 2.

- Value shape: null. Days until expiry, counted from when Flint issues a generated key or assigns a pool key. Null when keys do not expire. 

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 2.activation_limit

Declared alternatives: [WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 1.activation_limit](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributeslicense_key_configuration-variant-1activation_limit).

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 2.email_delivery_enabled

Declared alternatives: [WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 1.email_delivery_enabled](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributeslicense_key_configuration-variant-1email_delivery_enabled).

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 2.key_prefix

Declared alternatives: [WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 1.key_prefix](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributeslicense_key_configuration-variant-1key_prefix).

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 2.license_key_pool_id

Declared alternatives: [WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 1.license_key_pool_id](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributeslicense_key_configuration-variant-1license_key_pool_id).

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 2.source

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 2.source variant 1

anyOf group 1 variant 1: Source of the license keys..

- Value shape: string. Source of the license keys. Values: `"generated"`, `"pool"`.

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 2.source variant 2, 4

anyOf group 1 variant 2; anyOf group 2 variant 2.

- Value shape: null. Source of the license keys. 

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 2.source variant 3

anyOf group 2 variant 1: Source of the license keys..

- Value shape: string. Source of the license keys. Values: `"pool"`.

### WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 2.validity_period_days

Declared alternatives: [WebhookSnapshotProductVariantPreviousAttributes.license_key_configuration variant 1.validity_period_days](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributeslicense_key_configuration-variant-1validity_period_days).

### WebhookSnapshotProductVariantPreviousAttributes.line_item_tax_category

### WebhookSnapshotProductVariantPreviousAttributes.line_item_tax_category variant 1

anyOf variant 1: Stored Flint line-item tax category. New digital-product variants default to digital_goods when omitted. The stored value remains editable. Unset uses the merchant default..

- Value shape: string. Stored Flint line-item tax category. New digital-product variants default to digital_goods when omitted. The stored value remains editable. Unset uses the merchant default. Values: `"general"`, `"physical_goods"`, `"digital_goods"`, `"software"`, `"saas"`, `"services"`, `"professional_services"`, `"food"`, `"prepared_food"`, `"clothing"`, `"medical_goods"`, `"admission"`.

### WebhookSnapshotProductVariantPreviousAttributes.line_item_tax_category variant 2

anyOf variant 2.

- Value shape: null. Stored Flint line-item tax category. New digital-product variants default to digital_goods when omitted. The stored value remains editable. Unset uses the merchant default. 

### WebhookSnapshotProductVariantPreviousAttributes.merchant_id

Declared alternatives: [BundleArchivedMerchantEventDataPreviousAttributes.merchant_id](../models/BundleArchivedMerchantEventDataPreviousAttributes.md#bundlearchivedmerchanteventdatapreviousattributesmerchant_id).

### WebhookSnapshotProductVariantPreviousAttributes.metadata

Declared alternatives: [BundleArchivedMerchantEventDataPreviousAttributes.metadata](../models/BundleArchivedMerchantEventDataPreviousAttributes.md#bundlearchivedmerchanteventdatapreviousattributesmetadata).

### WebhookSnapshotProductVariantPreviousAttributes.modifier_set

Attached modifier set, included when expand=modifier_set is requested. Requires commerce.catalog.read in addition to the resource's read scope. Present only when `expand` includes `modifier_set`; `null` when expanded and there is no related modifier set. Also included when `expand` includes `variants.modifier_set`.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `created_at` | Conditional | string or null | When the modifier set was created, as an RFC3339 timestamp. `created_at`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributesmodifier_set-variant-1created_at). |
| `external_reference_id` | Conditional | string or null | Caller-owned identifier for this resource in an external system. `external_reference_id`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1external_reference_id). |
| `merchant_id` | Conditional | string or null | Identifier of the merchant that owns this modifier set. `merchant_id`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributesmodifier_set-variant-1merchant_id). |
| `metadata` | Conditional | Map of string or null | Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. `metadata`: [declared alternatives](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1line_items-variant-1-fields-1modifiers-variant-1-fields-1metadata). |
| `modifier_groups` | Conditional | Array of [ModifierSetGroupPreviousAttributes](../models/ModifierSetGroupPreviousAttributes.md#modifiersetgrouppreviousattributes) or null | Ordered group entries in this set, including the full content of reusable groups and groups owned by the set. `modifier_groups`: [declared alternatives](../models/ModifierSetArchivedMerchantEventDataPreviousAttributes.md#modifiersetarchivedmerchanteventdatapreviousattributesmodifier_groups). |
| `modifier_set_id` | Conditional | string or null | Stable identifier of the modifier set assigned to catalog items. `modifier_set_id`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributesmodifier_set-variant-1modifier_set_id). |
| `name` | Conditional | string or null | Name used to identify this modifier set. `name`: [declared alternatives](../models/ModifierSetArchivedMerchantEventDataPreviousAttributes.md#modifiersetarchivedmerchanteventdatapreviousattributesname). |
| `status` | Conditional | string or null | Lifecycle status of the modifier set. Only active sets can be offered to buyers; archived sets remain readable and cannot be edited. Values: `"active"`, `"inactive"`, `"archived"`. `status`: [declared alternatives](../models/ModifierSetArchivedMerchantEventDataPreviousAttributes.md#modifiersetarchivedmerchanteventdatapreviousattributesstatus). |
| `updated_at` | Conditional | string or null | When the modifier set or any group it contains last changed, as an RFC3339 timestamp. `updated_at`: [declared alternatives](../models/WebhookSnapshotProductVariantPreviousAttributes.md#webhooksnapshotproductvariantpreviousattributesmodifier_set-variant-1updated_at). |
| `version` | Conditional | integer or null | Version of the modifier set, including the groups it contains. `version`: [declared alternatives](../models/ModifierSetArchivedMerchantEventDataPreviousAttributes.md#modifiersetarchivedmerchanteventdatapreviousattributesversion). |

### WebhookSnapshotProductVariantPreviousAttributes.modifier_set variant 1

anyOf ModifierSetPreviousAttributes.

- Optional: `created_at`, `external_reference_id`, `merchant_id`, `metadata`, `modifier_groups`, `modifier_set_id`, `name`, `status`, `updated_at`, `version`.

### WebhookSnapshotProductVariantPreviousAttributes.modifier_set variant 2

anyOf variant 2.

- Undeclared: `created_at`, `external_reference_id`, `merchant_id`, `metadata`, `modifier_groups`, `modifier_set_id`, `name`, `status`, `updated_at`, `version`.
- Value shape: null. Attached modifier set, included when expand=modifier_set is requested. Requires commerce.catalog.read in addition to the resource's read scope. Present only when `expand` includes `modifier_set`; `null` when expanded and there is no related modifier set. Also included when `expand` includes `variants.modifier_set`. 

### WebhookSnapshotProductVariantPreviousAttributes.modifier_set variant 1.created_at

### WebhookSnapshotProductVariantPreviousAttributes.modifier_set variant 1.created_at variant 1

anyOf variant 1: When the modifier set was created, as an RFC3339 timestamp..

- Value shape: string. When the modifier set was created, as an RFC3339 timestamp. When the modifier set was created, as an RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### WebhookSnapshotProductVariantPreviousAttributes.modifier_set variant 1.created_at variant 2

anyOf variant 2.

- Value shape: null. When the modifier set was created, as an RFC3339 timestamp. 

### WebhookSnapshotProductVariantPreviousAttributes.modifier_set variant 1.external_reference_id

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.external_reference_id](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1external_reference_id).

### WebhookSnapshotProductVariantPreviousAttributes.modifier_set variant 1.merchant_id

### WebhookSnapshotProductVariantPreviousAttributes.modifier_set variant 1.merchant_id variant 1

anyOf variant 1: Identifier of the merchant that owns this modifier set..

- Value shape: string. Identifier of the merchant that owns this modifier set. Identifier of the merchant that owns this modifier set. Example: `"mer_01KEZF7C00KPYH1DDFPCCX3B6E"`. 

### WebhookSnapshotProductVariantPreviousAttributes.modifier_set variant 1.merchant_id variant 2

anyOf variant 2.

- Value shape: null. Identifier of the merchant that owns this modifier set. 

### WebhookSnapshotProductVariantPreviousAttributes.modifier_set variant 1.metadata

Declared alternatives: [OrderPlacedOnAccountEvent.data fields 1.previous_attributes.fulfillments variant 1.[] fields 1.line_items variant 1.[] fields 1.modifiers variant 1.[] fields 1.metadata](../models/OrderPlacedOnAccountEvent.md#orderplacedonaccounteventdata-fields-1previous_attributesfulfillments-variant-1-fields-1line_items-variant-1-fields-1modifiers-variant-1-fields-1metadata).

### WebhookSnapshotProductVariantPreviousAttributes.modifier_set variant 1.modifier_groups

Declared alternatives: [ModifierSetArchivedMerchantEventDataPreviousAttributes.modifier_groups](../models/ModifierSetArchivedMerchantEventDataPreviousAttributes.md#modifiersetarchivedmerchanteventdatapreviousattributesmodifier_groups).

### WebhookSnapshotProductVariantPreviousAttributes.modifier_set variant 1.modifier_set_id

### WebhookSnapshotProductVariantPreviousAttributes.modifier_set variant 1.modifier_set_id variant 1

anyOf variant 1: Stable identifier of the modifier set assigned to catalog items..

- Value shape: string. Stable identifier of the modifier set assigned to catalog items. Stable identifier of the modifier set assigned to catalog items. Example: `"ms_01KEZF7C007EWZVVFAWVJJM8NR"`. 

### WebhookSnapshotProductVariantPreviousAttributes.modifier_set variant 1.modifier_set_id variant 2

anyOf variant 2.

- Value shape: null. Stable identifier of the modifier set assigned to catalog items. 

### WebhookSnapshotProductVariantPreviousAttributes.modifier_set variant 1.name

Declared alternatives: [ModifierSetArchivedMerchantEventDataPreviousAttributes.name](../models/ModifierSetArchivedMerchantEventDataPreviousAttributes.md#modifiersetarchivedmerchanteventdatapreviousattributesname).

### WebhookSnapshotProductVariantPreviousAttributes.modifier_set variant 1.status

Declared alternatives: [ModifierSetArchivedMerchantEventDataPreviousAttributes.status](../models/ModifierSetArchivedMerchantEventDataPreviousAttributes.md#modifiersetarchivedmerchanteventdatapreviousattributesstatus).

### WebhookSnapshotProductVariantPreviousAttributes.modifier_set variant 1.updated_at

### WebhookSnapshotProductVariantPreviousAttributes.modifier_set variant 1.updated_at variant 1

anyOf variant 1: When the modifier set or any group it contains last changed, as an RFC3339 timestamp..

- Value shape: string. When the modifier set or any group it contains last changed, as an RFC3339 timestamp. When the modifier set or any group it contains last changed, as an RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### WebhookSnapshotProductVariantPreviousAttributes.modifier_set variant 1.updated_at variant 2

anyOf variant 2.

- Value shape: null. When the modifier set or any group it contains last changed, as an RFC3339 timestamp. 

### WebhookSnapshotProductVariantPreviousAttributes.modifier_set variant 1.version

Declared alternatives: [ModifierSetArchivedMerchantEventDataPreviousAttributes.version](../models/ModifierSetArchivedMerchantEventDataPreviousAttributes.md#modifiersetarchivedmerchanteventdatapreviousattributesversion).

### WebhookSnapshotProductVariantPreviousAttributes.modifier_set_id

### WebhookSnapshotProductVariantPreviousAttributes.modifier_set_id variant 1

anyOf variant 1: ID of the modifier set attached to the variant. `null` when no modifier set is attached..

- Value shape: string. ID of the modifier set attached to the variant. `null` when no modifier set is attached. 

### WebhookSnapshotProductVariantPreviousAttributes.modifier_set_id variant 2

anyOf variant 2.

- Value shape: null. ID of the modifier set attached to the variant. `null` when no modifier set is attached. 

### WebhookSnapshotProductVariantPreviousAttributes.name

### WebhookSnapshotProductVariantPreviousAttributes.name variant 1

anyOf variant 1: Variant name that distinguishes it from the product's other variants..

- Value shape: string. Variant name that distinguishes it from the product's other variants. 

### WebhookSnapshotProductVariantPreviousAttributes.name variant 2

anyOf variant 2.

- Value shape: null. Variant name that distinguishes it from the product's other variants. 

### WebhookSnapshotProductVariantPreviousAttributes.position

### WebhookSnapshotProductVariantPreviousAttributes.position variant 1

anyOf variant 1: Display order among the product's variants, starting at zero..

- Value shape: integer. Display order among the product's variants, starting at zero. Display order among the product's variants, starting at zero. Format: `int32`. 

### WebhookSnapshotProductVariantPreviousAttributes.position variant 2

anyOf variant 2.

- Value shape: null. Display order among the product's variants, starting at zero. 

### WebhookSnapshotProductVariantPreviousAttributes.product_id

### WebhookSnapshotProductVariantPreviousAttributes.product_id variant 1

anyOf variant 1: Identifier of the product this variant belongs to..

- Value shape: string. Identifier of the product this variant belongs to. 

### WebhookSnapshotProductVariantPreviousAttributes.product_id variant 2

anyOf variant 2.

- Value shape: null. Identifier of the product this variant belongs to. 

### WebhookSnapshotProductVariantPreviousAttributes.quantity_price_breaks

### WebhookSnapshotProductVariantPreviousAttributes.quantity_price_breaks variant 1

anyOf variant 1: Net unit prices in ascending minimum_quantity order. The largest minimum not above the line quantity applies; otherwise the base unit price applies. Empty when no breaks are configured. Gift card variants have no breaks..

- Value shape: Array of [QuantityPriceBreakPreviousAttributes](../models/QuantityPriceBreakPreviousAttributes.md#quantitypricebreakpreviousattributes). Net unit prices in ascending minimum_quantity order. The largest minimum not above the line quantity applies; otherwise the base unit price applies. Empty when no breaks are configured. Gift card variants have no breaks. Net unit prices in ascending minimum_quantity order. The largest minimum not above the line quantity applies; otherwise the base unit price applies. Empty when no breaks are configured. Gift card variants have no breaks. maxItems: `10`. 

### WebhookSnapshotProductVariantPreviousAttributes.quantity_price_breaks variant 2

anyOf variant 2.

- Value shape: null. Net unit prices in ascending minimum_quantity order. The largest minimum not above the line quantity applies; otherwise the base unit price applies. Empty when no breaks are configured. Gift card variants have no breaks. 

### WebhookSnapshotProductVariantPreviousAttributes.release_date

### WebhookSnapshotProductVariantPreviousAttributes.release_date variant 1

anyOf variant 1: Calendar release date in YYYY-MM-DD format. Null when no release date is set. Lines created while this date is after today in the merchant timezone are pre-orders. Existing order lines keep their release date..

- Value shape: string. Calendar release date in YYYY-MM-DD format. Null when no release date is set. Lines created while this date is after today in the merchant timezone are pre-orders. Existing order lines keep their release date. Calendar release date in YYYY-MM-DD format. Null when no release date is set. Lines created while this date is after today in the merchant timezone are pre-orders. Existing order lines keep their release date. Format: `date`. 

### WebhookSnapshotProductVariantPreviousAttributes.release_date variant 2

anyOf variant 2.

- Value shape: null. Calendar release date in YYYY-MM-DD format. Null when no release date is set. Lines created while this date is after today in the merchant timezone are pre-orders. Existing order lines keep their release date. 

### WebhookSnapshotProductVariantPreviousAttributes.selected_options

### WebhookSnapshotProductVariantPreviousAttributes.selected_options variant 1

anyOf variant 1: Always present. Empty collections are returned as []..

- Value shape: Array of [SelectedProductOptionPreviousAttributes](../models/SelectedProductOptionPreviousAttributes.md#selectedproductoptionpreviousattributes). Always present. Empty collections are returned as []. 

### WebhookSnapshotProductVariantPreviousAttributes.selected_options variant 2

anyOf variant 2.

- Value shape: null. Always present. Empty collections are returned as []. 

### WebhookSnapshotProductVariantPreviousAttributes.selected_options variant 1.[] fields 1

Field definitions: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.refunds variant 1.[] fields 1.line_item_allocations variant 1.[] fields 1.selected_options variant 1.[] fields 1](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesrefunds-variant-1-fields-1line_item_allocations-variant-1-fields-1selected_options-variant-1-fields-1).

### WebhookSnapshotProductVariantPreviousAttributes.sku

Declared alternatives: [BundleArchivedMerchantEventDataPreviousAttributes.sku](../models/BundleArchivedMerchantEventDataPreviousAttributes.md#bundlearchivedmerchanteventdatapreviousattributessku).

### WebhookSnapshotProductVariantPreviousAttributes.status

### WebhookSnapshotProductVariantPreviousAttributes.status variant 1

anyOf variant 1: Variant lifecycle status. Archived variants remain readable and cannot be edited..

- Value shape: string. Variant lifecycle status. Archived variants remain readable and cannot be edited. Values: `"active"`, `"inactive"`, `"archived"`.

### WebhookSnapshotProductVariantPreviousAttributes.status variant 2

anyOf variant 2.

- Value shape: null. Variant lifecycle status. Archived variants remain readable and cannot be edited. 

### WebhookSnapshotProductVariantPreviousAttributes.taxable

### WebhookSnapshotProductVariantPreviousAttributes.taxable variant 1

anyOf variant 1: Whether this item is subject to tax..

- Value shape: boolean. Whether this item is subject to tax. 

### WebhookSnapshotProductVariantPreviousAttributes.taxable variant 2

anyOf variant 2.

- Value shape: null. Whether this item is subject to tax. 

### WebhookSnapshotProductVariantPreviousAttributes.updated_at

Declared alternatives: [BundleArchivedMerchantEventDataPreviousAttributes.updated_at](../models/BundleArchivedMerchantEventDataPreviousAttributes.md#bundlearchivedmerchanteventdatapreviousattributesupdated_at).

### WebhookSnapshotProductVariantPreviousAttributes.variant_id

### WebhookSnapshotProductVariantPreviousAttributes.variant_id variant 1

anyOf variant 1: Stable identifier of the product variant..

- Value shape: string. Stable identifier of the product variant. 

### WebhookSnapshotProductVariantPreviousAttributes.variant_id variant 2

anyOf variant 2.

- Value shape: null. Stable identifier of the product variant. 

### WebhookSnapshotProductVariantPreviousAttributes.version

Declared alternatives: [BundleArchivedMerchantEventDataPreviousAttributes.version](../models/BundleArchivedMerchantEventDataPreviousAttributes.md#bundlearchivedmerchanteventdatapreviousattributesversion).


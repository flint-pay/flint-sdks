[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PublicShopListingSummaryInput

Summary of a public listing.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `bundle_id` | Optional | string | Listed bundle ID. Example: `"bun_01KEZF7C00TQ6S76Z6CVQF5SVN"`. |
| `category_handles` | Required | Array of string | Active category handles for this listing. |
| `compare_at_price_money` | Required | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) or null | Compare-at price for a single variant. Null when the listing has no single variant compare-at price. |
| `image` | Optional | [ImageInput](../models/ImageInput.md#imageinput) | First listed item image. An image with its URL, size, and alt text. |
| `inventory_availability` | Optional | [InventoryAvailabilityInput](../models/InventoryAvailabilityInput.md#inventoryavailabilityinput) | Current stock in whole bundles for a bundle listing. A product listing reports backorder here when all sellable variants are on backorder. See listing details for each variant's stock. Routed inventory and license key stock for one order line, computed at read time. Reads hold no stock. |
| `is_sold_out` | Required | boolean | Whether all sellable choices are sold out. |
| `name` | Required | string | Listed item name. |
| `price_range` | Required | [ProductPriceRangeInput](../models/ProductPriceRangeInput.md#productpricerangeinput) | Current price range in the shop currency. The lowest and highest unit prices across a product's variants. |
| `product_id` | Optional | string | Listed product ID. Example: `"prod_01KEZF7C00BVSHCNWVH528HB66"`. |
| `requires_selection` | Required | boolean | Whether a variant or required modifier must be selected. |
| `sale_price_range` | Optional | [ProductPriceRangeInput](../models/ProductPriceRangeInput.md#productpricerangeinput) | Unit price range after eligible automatic line promotions. Omitted when no choice is on sale. The lowest and highest unit prices across a product's variants. |
| `sale_prices` | Optional | Array of [CatalogSalePriceInput](../models/CatalogSalePriceInput.md#catalogsalepriceinput) | Automatic line promotion price previews for a bundle, before modifiers and tax. Checkout evaluates eligibility and totals for the full order. |
| `shop_listing_id` | Required | string | Shop listing ID. Example: `"shl_01KEZF7C005YZXRPWEH31ZXGKA"`. |
| `type` | Required | string | Listing type. Values: `"product"`, `"bundle"`. |


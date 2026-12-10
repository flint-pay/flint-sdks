[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ReturnReplacementLineItemInputCustom

The `custom` variant of `ReturnReplacementLineItemInput`.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `bundle_id` | Optional | string | ID of the bundle to send. Used when `type` is `bundle`. minLength: `1`. Example: `"bun_01KEZF7C00TQ6S76Z6CVQF5SVN"`. |
| `description` | Optional | string | Description of the replacement item. minLength: `1`. |
| `fulfillment` | Required | [LineItemFulfillmentRequest](../models/LineItemFulfillmentRequest.md#lineitemfulfillmentrequest) | Fulfillment requirements for custom replacement merchandise, using the same input as an order line. Required for custom lines; catalog lines use their catalog fulfillment profile. Fulfillment requirements you supply for an order line item, such as allowed fulfillment types, package size and weight, and origin. `fulfillment`: [field definitions](../models/ReturnReplacementLineItemInputBundle.md#returnreplacementlineiteminputbundlefulfillment). |
| `name` | Required | string | Name of the replacement item. Required when `type` is `custom`. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. |
| `quantity` | Required | integer | Whole-number quantity; fractional quantities are not supported. Format: `int64`. |
| `sku` | Optional | string | SKU of the replacement item. minLength: `1`. |
| `tax` | Optional | [OrderCalculatedLineItemTax](../models/OrderCalculatedLineItemTax.md#ordercalculatedlineitemtax) | Tax inputs for this replacement. Omit on a proposed line edit to keep its tax inputs. Automatic tax accepts taxability and category for custom merchandise. External tax can reuse an unambiguous original calculation for matching returned merchandise at the original destination. Tax inputs for replacement merchandise. Only merchants can supply these inputs. `tax`: [field definitions](../models/ReturnReplacementLineItemInputCustom.md#returnreplacementlineiteminputcustomtax). |
| `type` | Required | string | The source of the replacement merchandise: variant, bundle, or custom. Values: `"custom"`. |
| `unit_price_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Price of one replacement unit. Required when `type` is `custom` or `pricing_basis` is `merchant_agreed_price`. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `unit_price_money`: [field definitions](../models/ReturnReplacementLineItemInputBundle.md#returnreplacementlineiteminputbundleunit_price_money). |
| `variant_id` | Optional | string | ID of the variant to send. Used when `type` is `variant`. minLength: `1`. Example: `"var_01KEZF7C004GSH2KT8CNYVMHGX"`. |

### ReturnReplacementLineItemInputCustom.fulfillment

Field definitions: [ReturnReplacementLineItemInputBundle.fulfillment](../models/ReturnReplacementLineItemInputBundle.md#returnreplacementlineiteminputbundlefulfillment).

### ReturnReplacementLineItemInputCustom.tax

Tax inputs for this replacement. Omit on a proposed line edit to keep its tax inputs. Automatic tax accepts taxability and category for custom merchandise. External tax can reuse an unambiguous original calculation for matching returned merchandise at the original destination. Tax inputs for replacement merchandise. Only merchants can supply these inputs.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `calculation` | Optional | [TaxCalculationRequest](../models/TaxCalculationRequest.md#taxcalculationrequest) | Percentage tax components and price mode. Required when supplying tax for an external-tax replacement. A tax calculation you supply for a draft order line item, made of tax components and a price mode. `calculation`: [field definitions](../models/OrderCalculatedLineItemTax.md#ordercalculatedlineitemtax-variant-5calculation). |
| `line_item_tax_category` | Optional | string | Tax category for custom replacement merchandise on automatic-tax orders. Omit to use the order's default category. Values: [12 declared values](#returnreplacementlineiteminputcustomtax-line_item_tax_category-values). |
| `taxable` | Optional | boolean | Whether custom replacement merchandise is taxable. Defaults to true with automatic tax or a supplied calculation. Catalog merchandise uses its catalog taxability. |

#### ReturnReplacementLineItemInputCustom.tax line_item_tax_category values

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

### ReturnReplacementLineItemInputCustom.tax.calculation

Field definitions: [OrderCalculatedLineItemTax variant 5.calculation](../models/OrderCalculatedLineItemTax.md#ordercalculatedlineitemtax-variant-5calculation).

### ReturnReplacementLineItemInputCustom.unit_price_money

Field definitions: [ReturnReplacementLineItemInputBundle.unit_price_money](../models/ReturnReplacementLineItemInputBundle.md#returnreplacementlineiteminputbundleunit_price_money).


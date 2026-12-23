[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ReturnReplacementLineItemInputBundleInput

The `bundle` variant of `ReturnReplacementLineItemInput`.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `bundle_id` | Required | string | ID of the bundle to send. Used when `type` is `bundle`. minLength: `1`. Example: `"bun_01KEZF7C00TQ6S76Z6CVQF5SVN"`. |
| `description` | Optional | string | Description of the replacement item. minLength: `1`. |
| `fulfillment` | Optional | [LineItemFulfillmentRequestModelInput](../models/LineItemFulfillmentRequestModelInput.md#lineitemfulfillmentrequestmodelinput) | Fulfillment requirements for custom replacement merchandise, using the same input as an order line. Required for custom lines; catalog lines use their catalog fulfillment profile. Fulfillment requirements you supply for an order line item, such as allowed fulfillment types, package size and weight, and origin. |
| `name` | Optional | string | Name of the replacement item. Required when `type` is `custom`. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. |
| `quantity` | Required | integer | Whole-number quantity; fractional quantities are not supported. Format: `int64`. |
| `sku` | Optional | string | SKU of the replacement item. minLength: `1`. |
| `tax` | Optional | [OrderDraftLineItemTaxRequestModelInput](../models/OrderDraftLineItemTaxRequestModelInput.md#orderdraftlineitemtaxrequestmodelinput) and object | Tax inputs for this replacement, in the same shape as a draft order line's tax. Only merchants can supply them. Omit on a proposed line edit to keep its tax inputs. With automatic tax, custom merchandise accepts taxable (default true) and line_item_tax_category (default: the order's default category); catalog merchandise uses its catalog taxability. With external tax, send calculation; an unambiguous original calculation for matching returned merchandise at the original destination is reused when you omit it. External tax calculation for this catalog replacement. Its taxability comes from the catalog. Tax inputs for this replacement, in the same shape as a draft order line's tax. Only merchants can supply them. Omit on a proposed line edit to keep its tax inputs. With automatic tax, custom merchandise accepts taxable (default true) and line_item_tax_category (default: the order's default category); catalog merchandise uses its catalog taxability. With external tax, send calculation; an unambiguous original calculation for matching returned merchandise at the original destination is reused when you omit it. Tax settings you supply for a draft order line item: its tax category, whether it is taxable, and an optional tax calculation. External tax calculation for this catalog replacement. Its taxability comes from the catalog. `tax`: [field definitions](../models/ReturnReplacementLineItemInputBundleInput.md#returnreplacementlineiteminputbundleinputtax). |
| `type` | Required | string | The source of the replacement merchandise: variant, bundle, or custom. Values: `"bundle"`. |
| `unit_price_money` | Optional | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) | Price of one replacement unit. Required when `type` is `custom` or `pricing_basis` is `merchant_agreed_price`. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `variant_id` | Optional | string | ID of the variant to send. Used when `type` is `variant`. minLength: `1`. Example: `"var_01KEZF7C004GSH2KT8CNYVMHGX"`. |

### ReturnReplacementLineItemInputBundleInput.tax

Tax inputs for this replacement, in the same shape as a draft order line's tax. Only merchants can supply them. Omit on a proposed line edit to keep its tax inputs. With automatic tax, custom merchandise accepts taxable (default true) and line_item_tax_category (default: the order's default category); catalog merchandise uses its catalog taxability. With external tax, send calculation; an unambiguous original calculation for matching returned merchandise at the original destination is reused when you omit it. Tax settings you supply for a draft order line item: its tax category, whether it is taxable, and an optional tax calculation. External tax calculation for this catalog replacement. Its taxability comes from the catalog.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `calculation` | Required | [OrderDraftLineItemTaxCalculationRequestModelInput](../models/OrderDraftLineItemTaxCalculationRequestModelInput.md#orderdraftlineitemtaxcalculationrequestmodelinput) | The tax you supply for this line item. Used when the order's tax `mode` is `external`. A tax calculation you supply for a draft order line item, made of tax components and a price mode. |
| `line_item_tax_category` | Optional | string | Flint line-item tax category. Values: [12 declared values](#returnreplacementlineiteminputbundleinputtax-line_item_tax_category-values). |
| `taxable` | Optional | boolean | Whether the line item is subject to tax. |

#### ReturnReplacementLineItemInputBundleInput.tax line_item_tax_category values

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


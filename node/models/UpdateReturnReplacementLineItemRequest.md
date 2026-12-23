[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## UpdateReturnReplacementLineItemRequest

A replacement item to keep or add when updating a return resolution. Include `return_replacement_line_item_id` to keep an existing one.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `bundle_id` | Conditional | string | ID of the bundle to send. Used when `type` is `bundle`. minLength: `1`. Example: `"bun_01KEZF7C00TQ6S76Z6CVQF5SVN"`. |
| `description` | Optional | string | Description of the replacement item. minLength: `1`. |
| `fulfillment` | Conditional | [LineItemFulfillmentRequest](../models/LineItemFulfillmentRequest.md#lineitemfulfillmentrequest) | Fulfillment requirements for custom replacement merchandise, using the same input as an order line. Required for custom lines; catalog lines use their catalog fulfillment profile. Fulfillment requirements you supply for an order line item, such as allowed fulfillment types, package size and weight, and origin. `fulfillment`: [field definitions](../models/ReturnReplacementLineItemInputBundle.md#returnreplacementlineiteminputbundlefulfillment). |
| `name` | Conditional | string | Name of the replacement item. Required when `type` is `custom`. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. |
| `quantity` | Required | integer | Whole-number quantity; fractional quantities are not supported. Format: `int64`. |
| `return_replacement_line_item_id` | Optional | string | ID of an existing replacement line to keep. Leave out to add a new line. minLength: `1`. Example: `"retrepli_01KEZF7C00F6P8VWG80G0JC8W2"`. |
| `sku` | Optional | string | SKU of the replacement item. minLength: `1`. |
| `tax` | Optional | Varies by condition | Tax inputs for this replacement, in the same shape as a draft order line's tax. Only merchants can supply them. Omit on a proposed line edit to keep its tax inputs. With automatic tax, custom merchandise accepts taxable (default true) and line_item_tax_category (default: the order's default category); catalog merchandise uses its catalog taxability. With external tax, send calculation; an unambiguous original calculation for matching returned merchandise at the original destination is reused when you omit it. Tax settings you supply for a draft order line item: its tax category, whether it is taxable, and an optional tax calculation. `tax`: [field definitions](../models/ReturnReplacementLineItemInputBundle.md#returnreplacementlineiteminputbundletax), [field definitions](../models/ReturnReplacementLineItemInputCustom.md#returnreplacementlineiteminputcustomtax). |
| `type` | Required | string | The source of the replacement merchandise: variant, bundle, or custom. Values: `"variant"`, `"bundle"`, `"custom"`. |
| `unit_price_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Price of one replacement unit. Required when `type` is `custom` or `pricing_basis` is `merchant_agreed_price`. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `unit_price_money`: [field definitions](../models/ReturnReplacementLineItemInputBundle.md#returnreplacementlineiteminputbundleunit_price_money). |
| `variant_id` | Conditional | string | ID of the variant to send. Used when `type` is `variant`. minLength: `1`. Example: `"var_01KEZF7C004GSH2KT8CNYVMHGX"`. |

### UpdateReturnReplacementLineItemRequest variant 1: `type` = `"variant"`

oneOf with type: "variant": The `variant` variant of `UpdateReturnReplacementLineItemInput`..

- Condition: not (at least one(present(`bundle_id`); present(`name`); present(`fulfillment`))).
- Required: `variant_id`.
- Optional: `bundle_id`, `fulfillment`, `name`.
- Constraints for `tax`: [OrderCalculatedLineItemTax](../models/OrderCalculatedLineItemTax.md#ordercalculatedlineitemtax) and object. External tax calculation for this catalog replacement. Its taxability comes from the catalog.
- Constraints for `type`: Values: `"variant"`.

### UpdateReturnReplacementLineItemRequest variant 2: `type` = `"bundle"`

oneOf with type: "bundle": The `bundle` variant of `UpdateReturnReplacementLineItemInput`..

- Condition: not (at least one(present(`variant_id`); present(`name`); present(`fulfillment`))).
- Required: `bundle_id`.
- Optional: `fulfillment`, `name`, `variant_id`.
- Constraints for `tax`: [OrderCalculatedLineItemTax](../models/OrderCalculatedLineItemTax.md#ordercalculatedlineitemtax) and object. External tax calculation for this catalog replacement. Its taxability comes from the catalog.
- Constraints for `type`: Values: `"bundle"`.

### UpdateReturnReplacementLineItemRequest variant 3: `type` = `"custom"`

oneOf with type: "custom": The `custom` variant of `UpdateReturnReplacementLineItemInput`..

- Condition: not (at least one(present(`variant_id`); present(`bundle_id`))).
- Required: `fulfillment`, `name`.
- Optional: `bundle_id`, `variant_id`.
- Constraints for `tax`: [OrderCalculatedLineItemTax](../models/OrderCalculatedLineItemTax.md#ordercalculatedlineitemtax).
- Constraints for `type`: Values: `"custom"`.

### UpdateReturnReplacementLineItemRequest.fulfillment

Field definitions: [ReturnReplacementLineItemInputBundle.fulfillment](../models/ReturnReplacementLineItemInputBundle.md#returnreplacementlineiteminputbundlefulfillment).

### UpdateReturnReplacementLineItemRequest variant 1.tax

Field definitions: [ReturnReplacementLineItemInputBundle.tax](../models/ReturnReplacementLineItemInputBundle.md#returnreplacementlineiteminputbundletax).

### UpdateReturnReplacementLineItemRequest.unit_price_money

Field definitions: [ReturnReplacementLineItemInputBundle.unit_price_money](../models/ReturnReplacementLineItemInputBundle.md#returnreplacementlineiteminputbundleunit_price_money).

### UpdateReturnReplacementLineItemRequest variant 2.tax

Field definitions: [ReturnReplacementLineItemInputBundle.tax](../models/ReturnReplacementLineItemInputBundle.md#returnreplacementlineiteminputbundletax).

### UpdateReturnReplacementLineItemRequest variant 3.tax

Field definitions: [ReturnReplacementLineItemInputCustom.tax](../models/ReturnReplacementLineItemInputCustom.md#returnreplacementlineiteminputcustomtax).


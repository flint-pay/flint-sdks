[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ReturnReplacementLineItemRequestInput

A replacement item to include in a return resolution, from a variant, a bundle, or a custom name and price.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `bundle_id` | Conditional | string | ID of the bundle to send. Used when `type` is `bundle`. minLength: `1`. Example: `"bun_01KEZF7C00TQ6S76Z6CVQF5SVN"`. |
| `description` | Optional | string | Description of the replacement item. minLength: `1`. |
| `fulfillment` | Conditional | [LineItemFulfillmentRequestModelInput](../models/LineItemFulfillmentRequestModelInput.md#lineitemfulfillmentrequestmodelinput) | Fulfillment requirements for custom replacement merchandise, using the same input as an order line. Required for custom lines; catalog lines use their catalog fulfillment profile. Fulfillment requirements you supply for an order line item, such as allowed fulfillment types, package size and weight, and origin. |
| `name` | Conditional | string | Name of the replacement item. Required when `type` is `custom`. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. |
| `quantity` | Required | integer | Whole-number quantity; fractional quantities are not supported. Format: `int64`. |
| `sku` | Optional | string | SKU of the replacement item. minLength: `1`. |
| `tax` | Optional | Varies by condition | Tax inputs for this replacement, in the same shape as a draft order line's tax. Only merchants can supply them. Omit on a proposed line edit to keep its tax inputs. With automatic tax, custom merchandise accepts taxable (default true) and line_item_tax_category (default: the order's default category); catalog merchandise uses its catalog taxability. With external tax, send calculation; an unambiguous original calculation for matching returned merchandise at the original destination is reused when you omit it. Tax settings you supply for a draft order line item: its tax category, whether it is taxable, and an optional tax calculation. `tax`: [field definitions](../models/ReturnReplacementLineItemInputBundleInput.md#returnreplacementlineiteminputbundleinputtax). |
| `type` | Required | string | The source of the replacement merchandise: variant, bundle, or custom. Values: `"variant"`, `"bundle"`, `"custom"`. |
| `unit_price_money` | Optional | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) | Price of one replacement unit. Required when `type` is `custom` or `pricing_basis` is `merchant_agreed_price`. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `variant_id` | Conditional | string | ID of the variant to send. Used when `type` is `variant`. minLength: `1`. Example: `"var_01KEZF7C004GSH2KT8CNYVMHGX"`. |

### ReturnReplacementLineItemRequestInput variant 1: `type` = `"variant"`

oneOf with type: "variant": The `variant` variant of `ReturnReplacementLineItemInput`..

- Condition: not (at least one(present(`bundle_id`); present(`name`); present(`fulfillment`))).
- Required: `variant_id`.
- Optional: `bundle_id`, `fulfillment`, `name`.
- Constraints for `tax`: [OrderDraftLineItemTaxRequestModelInput](../models/OrderDraftLineItemTaxRequestModelInput.md#orderdraftlineitemtaxrequestmodelinput) and object. External tax calculation for this catalog replacement. Its taxability comes from the catalog.
- Constraints for `type`: Values: `"variant"`.

### ReturnReplacementLineItemRequestInput variant 2: `type` = `"bundle"`

oneOf with type: "bundle": The `bundle` variant of `ReturnReplacementLineItemInput`..

- Condition: not (at least one(present(`variant_id`); present(`name`); present(`fulfillment`))).
- Required: `bundle_id`.
- Optional: `fulfillment`, `name`, `variant_id`.
- Constraints for `tax`: [OrderDraftLineItemTaxRequestModelInput](../models/OrderDraftLineItemTaxRequestModelInput.md#orderdraftlineitemtaxrequestmodelinput) and object. External tax calculation for this catalog replacement. Its taxability comes from the catalog.
- Constraints for `type`: Values: `"bundle"`.

### ReturnReplacementLineItemRequestInput variant 3: `type` = `"custom"`

oneOf with type: "custom": The `custom` variant of `ReturnReplacementLineItemInput`..

- Condition: not (at least one(present(`variant_id`); present(`bundle_id`))).
- Required: `fulfillment`, `name`.
- Optional: `bundle_id`, `variant_id`.
- Constraints for `tax`: [OrderDraftLineItemTaxRequestModelInput](../models/OrderDraftLineItemTaxRequestModelInput.md#orderdraftlineitemtaxrequestmodelinput).
- Constraints for `type`: Values: `"custom"`.

### ReturnReplacementLineItemRequestInput variant 1.tax

Field definitions: [ReturnReplacementLineItemInputBundleInput.tax](../models/ReturnReplacementLineItemInputBundleInput.md#returnreplacementlineiteminputbundleinputtax).

### ReturnReplacementLineItemRequestInput variant 2.tax

Field definitions: [ReturnReplacementLineItemInputBundleInput.tax](../models/ReturnReplacementLineItemInputBundleInput.md#returnreplacementlineiteminputbundleinputtax).


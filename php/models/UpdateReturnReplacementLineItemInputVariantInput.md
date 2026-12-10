[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## UpdateReturnReplacementLineItemInputVariantInput

The `variant` variant of `UpdateReturnReplacementLineItemInput`.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `bundle_id` | Optional | string | ID of the bundle to send. Used when `type` is `bundle`. minLength: `1`. Example: `"bun_01KEZF7C00TQ6S76Z6CVQF5SVN"`. |
| `description` | Optional | string | Description of the replacement item. minLength: `1`. |
| `fulfillment` | Optional | [LineItemFulfillmentRequestModelInput](../models/LineItemFulfillmentRequestModelInput.md#lineitemfulfillmentrequestmodelinput) | Fulfillment requirements for custom replacement merchandise, using the same input as an order line. Required for custom lines; catalog lines use their catalog fulfillment profile. Fulfillment requirements you supply for an order line item, such as allowed fulfillment types, package size and weight, and origin. |
| `name` | Optional | string | Name of the replacement item. Required when `type` is `custom`. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. |
| `quantity` | Required | integer | Whole-number quantity; fractional quantities are not supported. Format: `int64`. |
| `return_replacement_line_item_id` | Optional | string | ID of an existing replacement line to keep. Leave out to add a new line. minLength: `1`. Example: `"retrepli_01KEZF7C00F6P8VWG80G0JC8W2"`. |
| `sku` | Optional | string | SKU of the replacement item. minLength: `1`. |
| `tax` | Optional | [ReturnReplacementTaxRequestInput](../models/ReturnReplacementTaxRequestInput.md#returnreplacementtaxrequestinput) and object | Tax inputs for this replacement. Omit on a proposed line edit to keep its tax inputs. Automatic tax accepts taxability and category for custom merchandise. External tax can reuse an unambiguous original calculation for matching returned merchandise at the original destination. External tax calculation for this catalog replacement. Its taxability comes from the catalog. Tax inputs for this replacement. Omit on a proposed line edit to keep its tax inputs. Automatic tax accepts taxability and category for custom merchandise. External tax can reuse an unambiguous original calculation for matching returned merchandise at the original destination. Tax inputs for replacement merchandise. Only merchants can supply these inputs. External tax calculation for this catalog replacement. Its taxability comes from the catalog. `tax`: [field definitions](../models/ReturnReplacementLineItemInputBundleInput.md#returnreplacementlineiteminputbundleinputtax). |
| `type` | Required | string | The source of the replacement merchandise: variant, bundle, or custom. Values: `"variant"`. |
| `unit_price_money` | Optional | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) | Price of one replacement unit. Required when `type` is `custom` or `pricing_basis` is `merchant_agreed_price`. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `variant_id` | Required | string | ID of the variant to send. Used when `type` is `variant`. minLength: `1`. Example: `"var_01KEZF7C004GSH2KT8CNYVMHGX"`. |

### UpdateReturnReplacementLineItemInputVariantInput.tax

Field definitions: [ReturnReplacementLineItemInputBundleInput.tax](../models/ReturnReplacementLineItemInputBundleInput.md#returnreplacementlineiteminputbundleinputtax).


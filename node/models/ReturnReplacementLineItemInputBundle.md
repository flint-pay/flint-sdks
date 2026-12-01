[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ReturnReplacementLineItemInputBundle

The `bundle` variant of `ReturnReplacementLineItemInput`.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `bundle_id` | Required | string | ID of the bundle to send. Used when `type` is `bundle`. minLength: `1`. Example: `"bun_01KEZF7C00TQ6S76Z6CVQF5SVN"`. |
| `description` | Optional | string | Description of the replacement item. minLength: `1`. |
| `fulfillment` | Optional | [LineItemFulfillmentRequest](../models/LineItemFulfillmentRequest.md#lineitemfulfillmentrequest) | Fulfillment requirements for custom replacement merchandise, using the same input as an order line. Required for custom lines; catalog lines use their catalog fulfillment profile. Fulfillment requirements you supply for an order line item, such as allowed fulfillment types, package size and weight, and origin. `fulfillment`: [field definitions](../models/ReturnReplacementLineItemInputBundle.md#returnreplacementlineiteminputbundlefulfillment). |
| `name` | Optional | string | Name of the replacement item. Required when `type` is `custom`. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. |
| `quantity` | Required | integer | Whole-number quantity; fractional quantities are not supported. Format: `int64`. |
| `sku` | Optional | string | SKU of the replacement item. minLength: `1`. |
| `tax` | Optional | [ReturnReplacementTaxRequest](../models/ReturnReplacementTaxRequest.md#returnreplacementtaxrequest) and object | Merchant-supplied external tax. Omit to keep a proposed line's frozen calculation or reuse an unambiguous original calculation for matching returned merchandise at the original destination. Automatic and callback orders calculate their own tax. External tax calculation for this catalog replacement. Its taxability comes from the catalog. Merchant-supplied external tax. Omit to keep a proposed line's frozen calculation or reuse an unambiguous original calculation for matching returned merchandise at the original destination. Automatic and callback orders calculate their own tax. External tax for replacement merchandise. Allowed only on merchant requests for external-tax orders. External tax calculation for this catalog replacement. Its taxability comes from the catalog. `tax`: [field definitions](../models/ReturnReplacementLineItemInputBundle.md#returnreplacementlineiteminputbundletax). |
| `type` | Required | string | The source of the replacement merchandise: variant, bundle, or custom. Values: `"bundle"`. |
| `unit_price_money` | Optional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Price of one replacement unit. Required when `type` is `custom` or `pricing_basis` is `merchant_agreed_price`. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `unit_price_money`: [field definitions](../models/ReturnReplacementLineItemInputBundle.md#returnreplacementlineiteminputbundleunit_price_money). |
| `variant_id` | Optional | string | ID of the variant to send. Used when `type` is `variant`. minLength: `1`. Example: `"var_01KEZF7C004GSH2KT8CNYVMHGX"`. |

### ReturnReplacementLineItemInputBundle.fulfillment

Fulfillment requirements for custom replacement merchandise, using the same input as an order line. Required for custom lines; catalog lines use their catalog fulfillment profile. Fulfillment requirements you supply for an order line item, such as allowed fulfillment types, package size and weight, and origin.

Field definitions: [shared fields](CreateOrderLineItemInputBundle.md#createorderlineiteminputbundlefulfillment).

### ReturnReplacementLineItemInputBundle.fulfillment.origin_policy

Field definitions: [CreateOrderLineItemInputBundle.fulfillment.origin_policy](../models/CreateOrderLineItemInputBundle.md#createorderlineiteminputbundlefulfillmentorigin_policy).

### ReturnReplacementLineItemInputBundle.tax

Merchant-supplied external tax. Omit to keep a proposed line's frozen calculation or reuse an unambiguous original calculation for matching returned merchandise at the original destination. Automatic and callback orders calculate their own tax. External tax for replacement merchandise. Allowed only on merchant requests for external-tax orders. External tax calculation for this catalog replacement. Its taxability comes from the catalog.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `calculation` | Required | [TaxCalculationRequest](../models/TaxCalculationRequest.md#taxcalculationrequest) | External percentage tax components and price mode for this replacement line. A tax calculation you supply for a draft order line item, made of tax components and a price mode. `calculation`: [field definitions](../models/ReturnReplacementLineItemInputBundle.md#returnreplacementlineiteminputbundletaxcalculation). |
| `taxable` | Optional | boolean | Whether custom replacement merchandise is taxable. Defaults to true for custom merchandise with this calculation. Omit for catalog merchandise, which uses the catalog's taxability. |

### ReturnReplacementLineItemInputBundle.tax.calculation

External percentage tax components and price mode for this replacement line. A tax calculation you supply for a draft order line item, made of tax components and a price mode.

Field definitions: [shared fields](CreateOrderLineItemInputBundle.md#createorderlineiteminputbundletaxcalculation).

### ReturnReplacementLineItemInputBundle.tax.calculation.components[]

Field definitions: [CreateOrderLineItemInputBundle.tax.calculation.components[]](../models/CreateOrderLineItemInputBundle.md#createorderlineiteminputbundletaxcalculationcomponents).

### ReturnReplacementLineItemInputBundle.unit_price_money

Price of one replacement unit. Required when `type` is `custom` or `pricing_basis` is `merchant_agreed_price`. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).


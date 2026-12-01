[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutQuickPayItemRequest

A single custom item to charge on a checkout session, supplied as `quick_pay_item`: a name, an amount, and optional tax settings.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Required | object | Positive price for the quick-pay item. `amount_money`: [field definitions](../models/CheckoutQuickPayItemRequest.md#checkoutquickpayitemrequestamount_money). |
| `name` | Required | string | Name shown for the item. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. |
| `product_type` | Optional | string | Classification of the item for ACH debit. Physical and digital items are goods. A service classifies the payment as services. A fee alone cannot use ACH. Omit to leave the item unclassified. Values: `"physical"`, `"service"`, `"fee"`, `"digital"`. |
| `tax` | Optional | [OrderLineItemTax](../models/OrderLineItemTax.md#orderlineitemtax) | Tax settings for the item. A line item's tax category and whether it is taxable. `tax`: [field definitions](../models/CheckoutQuickPayItemRequest.md#checkoutquickpayitemrequesttax). |

### CheckoutQuickPayItemRequest.amount_money

Positive price for the quick-pay item.

Field definitions: [shared fields](CapturePaymentIntentRequest.md#capturepaymentintentrequestamount_money).

### CheckoutQuickPayItemRequest.tax

Tax settings for the item. A line item's tax category and whether it is taxable.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `line_item_tax_category` | Optional | string | Flint line-item tax category. A bundle line takes the stored category shared by all component variants when added; all must also share taxability. Unset uses the merchant default and equals only another unset category. Values: [12 declared values](#checkoutquickpayitemrequesttax-line_item_tax_category-values). |
| `taxable` | Optional | boolean | Whether the line is subject to tax. A bundle line takes the taxability shared by all component variants when added; they must also share their stored tax category. |

#### CheckoutQuickPayItemRequest.tax line_item_tax_category values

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


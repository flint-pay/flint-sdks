[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CustomerOnAccountPreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `credit_limit_money` | Optional | [MoneyValuePreviousAttributesInput](../models/MoneyValuePreviousAttributesInput.md#moneyvaluepreviousattributesinput) or null | The most this customer's open invoice balance can reach through on-account checkout orders, in this currency. Null when the customer has no limit. |
| `enabled` | Optional | boolean or null | Whether this customer can place orders on account at checkouts that offer it. `enabled`: [declared alternatives](../models/CustomerOnAccountPreviousAttributesInput.md#customeronaccountpreviousattributesinputenabled). |

### CustomerOnAccountPreviousAttributesInput.enabled

### CustomerOnAccountPreviousAttributesInput.enabled variant 1

anyOf variant 1: Whether this customer can place orders on account at checkouts that offer it..

- Value shape: boolean. Whether this customer can place orders on account at checkouts that offer it. 

### CustomerOnAccountPreviousAttributesInput.enabled variant 2

anyOf variant 2.

- Value shape: null. Whether this customer can place orders on account at checkouts that offer it. 


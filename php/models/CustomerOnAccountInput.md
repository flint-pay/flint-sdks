[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CustomerOnAccountInput

The customer's on-account approval and credit limit.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `credit_limit_money` | Required | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) or null | The most this customer's open invoice balance can reach through on-account checkout orders, in this currency. Null when the customer has no limit. |
| `enabled` | Required | boolean | Whether this customer can place orders on account at checkouts that offer it. |


[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CustomerOnAccount

The customer's on-account approval and credit limit.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `credit_limit_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) or null | The most this customer's open invoice balance can reach through on-account checkout orders, in this currency. Null when the customer has no limit. |
| `enabled` | Required | boolean | Whether this customer can place orders on account at checkouts that offer it. |


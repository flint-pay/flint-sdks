[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CustomerOnAccount

The customer's on-account approval and credit limit.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `credit_limit_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) or null | The most this customer's open invoice balance can reach through on-account checkout orders, in this currency. Null when the customer has no limit. `credit_limit_money`: [declared alternatives](../models/CustomerOnAccount.md#customeronaccountcredit_limit_money). |
| `enabled` | Required | boolean | Whether this customer can place orders on account at checkouts that offer it. |

### CustomerOnAccount.credit_limit_money

The most this customer's open invoice balance can reach through on-account checkout orders, in this currency. Null when the customer has no limit.

Field definitions: [shared fields](PromotionRuleValue.md#promotionrulevalue).

### CustomerOnAccount.credit_limit_money variant 1

anyOf MoneyValue: Monetary amount represented as integer minor units plus an ISO 4217 currency code..

- Required: `amount`, `currency`.

### CustomerOnAccount.credit_limit_money variant 2

anyOf variant 2.

- Undeclared: `amount`, `currency`.
- Value shape: null. The most this customer's open invoice balance can reach through on-account checkout orders, in this currency. Null when the customer has no limit. 


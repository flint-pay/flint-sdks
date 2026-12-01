[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CustomerOnAccountRequestInput

Patch object. Fields you send are applied. Fields you omit are unchanged.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `credit_limit_money` | Optional | object or null | The most this customer's open invoice balance can reach through on-account checkout orders, in this currency. Null when the customer has no limit. Send null to clear it. `credit_limit_money`: [field definitions](../models/CustomerOnAccountRequestInput.md#customeronaccountrequestinputcredit_limit_money). |
| `enabled` | Optional | boolean | Whether this customer can place orders on account at checkouts that offer it. |

### CustomerOnAccountRequestInput.credit_limit_money

The most this customer's open invoice balance can reach through on-account checkout orders, in this currency. Null when the customer has no limit. Send null to clear it.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount` | Required | integer string | Positive amount in minor currency units. Use an integer string (decimal digits), not a floating-point number. Format: `int64`. minimum: `1`. |
| `currency` | Required | string | Three-letter ISO 4217 currency code. minLength: `1`. pattern: `^[A-Z]{3}$`. |


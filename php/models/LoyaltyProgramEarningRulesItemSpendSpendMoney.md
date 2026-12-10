[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyProgramEarningRulesItemSpendSpendMoney

Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount` | Required | integer string | Amount in cents required to earn one increment of points. Use an integer string (decimal digits), not a floating-point number. Format: `int64`. minimum: `1`. |
| `currency` | Required | string | Uses ISO 4217 currency codes. Values: `"USD"`. |


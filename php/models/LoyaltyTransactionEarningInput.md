[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyTransactionEarningInput

The points contributed by one earning rule.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `name` | Required | string or null | The rule's name when points were posted. Null when the rule had no name. |
| `points` | Required | integer | Signed points contributed by this rule. Format: `int64`. |
| `type` | Required | string | The type of the earning rule. Values: `"spend"`, `"order"`, `"item"`, `"enrollment"`. |


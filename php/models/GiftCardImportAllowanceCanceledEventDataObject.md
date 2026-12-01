[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## GiftCardImportAllowanceCanceledEventDataObject

The affected public resource without expansions, client authority fields, or fields computed for an individual caller.

The resource snapshot, without expansions. Webhooks omit no additional fields.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The amount approved, in USD. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `approved_by_user_id` | Required | string | The Dashboard user who approved the allowance. |
| `canceled_at` | Optional | string | When the allowance was canceled or replaced. Present when status is canceled. Format: `date-time`. |
| `canceled_by_user_id` | Optional | string | The Dashboard user who canceled the allowance or approved its replacement. Present when status is canceled. |
| `created_at` | Required | string | When the allowance was approved and became available. Format: `date-time`. |
| `expires_at` | Required | string | The exclusive end of the approved window. Format: `date-time`. |
| `gift_card_import_allowance_id` | Required | string | The unique ID of this approval. |
| `import_id` | Optional | string | The waiting import this allowance was approved for, when present. |
| `remaining_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The unused amount in USD while active. Zero after the allowance ends. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `status` | Required | string | The current status. The allowance reads as expired once its window ends. Values: `"active"`, `"used_up"`, `"expired"`, `"canceled"`. |
| `used_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The value already drawn from this allowance, in USD. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `used_up_at` | Optional | string | When the allowance was fully drawn. Present when status is used_up. Format: `date-time`. |


[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyRewardPreviewRequest

The order to evaluate against the loyalty catalog.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `order_id` | Required | string | The order to evaluate. minLength: `1`. pattern: `^ord_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"ord_01KEZF7C0054GQKJ142A8X367A"`. |


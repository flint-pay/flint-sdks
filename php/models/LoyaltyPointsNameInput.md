[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyPointsNameInput

The singular and plural names buyers see for program points.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `plural` | Required | string | What multiple points are called. minLength: `1`. maxLength: `32`. |
| `singular` | Required | string | What one point is called. minLength: `1`. maxLength: `32`. |


[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyPointsNameRequestInput

Request input. Response: [LoyaltyPointsName](../models/LoyaltyPointsName.md#loyaltypointsname).

The two names buyers will see for one point and for multiple points.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `plural` | Required | string | What multiple points are called. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. maxLength: `32`. |
| `singular` | Required | string | What one point is called. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: `1`. maxLength: `32`. |


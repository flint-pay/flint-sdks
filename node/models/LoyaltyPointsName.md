[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyPointsName







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `plural` | Required | string | minLength: `1`. maxLength: `32`. |
| `singular` | Required | string | minLength: `1`. maxLength: `32`. |

### LoyaltyPointsName variant 1

anyOf variant 1: Declared schema LoyaltyPointsName. The singular and plural names buyers see for program points..

- Constraints for `plural`: What multiple points are called.
- Constraints for `singular`: What one point is called.

### LoyaltyPointsName variant 2

anyOf variant 2: Declared schema LoyaltyPointsNameRequest. The two names buyers will see for one point and for multiple points..

- Constraints for `plural`: What multiple points are called. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
- Constraints for `singular`: What one point is called. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.


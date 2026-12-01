[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ImportOpeningStockRequestInput

The opening quantity for a variant at one Location.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `location_id` | Required | string | The Location where the opening quantity is counted. minLength: `1`. pattern: `^loc_[0-9A-HJKMNP-TV-Z]{26}$`. Example: `"loc_01KEZF7C00CMHRRYA3MV996JB2"`. |
| `on_hand_quantity` | Required | integer | The quantity on hand at the Location. Send a whole number because fractional quantities are not supported. Format: `int64`. minimum: `0`. maximum: `1000000000`. |


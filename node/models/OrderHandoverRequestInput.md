[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## OrderHandoverRequestInput

Request input. Response: [OrderHandover](../models/OrderHandover.md#orderhandover).

How the buyer receives goods at a location in place of a delivery selection.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `location_id` | Required | string | Active location with a complete address where the buyer receives the goods. Inventory and automatic tax use this location. minLength: `1`. Example: `"loc_01KEZF7C00CMHRRYA3MV996JB2"`. |
| `timezone` | Optional | string | IANA timezone for displaying the pickup window. Defaults to the location timezone, then the merchant timezone, then UTC. minLength: `1`. maxLength: `255`. |
| `type` | Required | string | Selects whether goods are handed over at payment or held for pickup. Values: `"carry_out"`, `"pickup"`. |
| `window_end_at` | Optional | string | End of the pickup window, as an RFC 3339 timestamp. Requires window_start_at and must be after it and at most 24 hours later. Format: `date-time`. minLength: `1`. Example: `"2026-08-02T16:00:00Z"`. |
| `window_start_at` | Optional | string | Promised pickup time, as an RFC 3339 timestamp. Past times are accepted. Format: `date-time`. minLength: `1`. Example: `"2026-08-02T16:00:00Z"`. |

### OrderHandoverRequestInput variant 1: `type` = `"carry_out"`

oneOf with type: "carry_out": How the buyer receives goods at a location in place of a delivery selection..

- Constraints for `type`: Values: `"carry_out"`.

### OrderHandoverRequestInput variant 2: `type` = `"pickup"`

oneOf with type: "pickup": How the buyer receives goods at a location in place of a delivery selection..

- Constraints for `type`: Values: `"pickup"`.


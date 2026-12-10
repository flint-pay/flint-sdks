[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyEarningScheduleInput

The time window in which an earning rule applies.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `ends_at` | Optional | string | Time when the rule stops applying. Omit for no end time. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `starts_at` | Optional | string | Earliest time the rule applies. Omit for no start time. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `timezone` | Optional | string | IANA timezone used for display. The timestamps are absolute. minLength: `1`. maxLength: `255`. |


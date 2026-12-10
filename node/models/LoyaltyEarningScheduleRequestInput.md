[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyEarningScheduleRequestInput

Request input. Response: [PromotionSchedule](../models/PromotionSchedule.md#promotionschedule).

Replaced as a whole: send every schedule field you want to keep. minProperties: `1`.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `ends_at` | Optional | string | Time when the rule stops applying. Format: `date-time`. minLength: `1`. Example: `"2026-08-02T16:00:00Z"`. |
| `starts_at` | Optional | string | Earliest time the rule applies. Format: `date-time`. minLength: `1`. Example: `"2026-08-02T16:00:00Z"`. |
| `timezone` | Optional | string | IANA timezone used for display. minLength: `1`. maxLength: `255`. |


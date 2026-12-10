[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PromotionSchedule







| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `ends_at` | Optional | string | Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `starts_at` | Optional | string | Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `timezone` | Optional | string | minLength: `1`. maxLength: `255`. |

### PromotionSchedule variant 1

anyOf variant 1: Declared schema LoyaltyEarningSchedule. The time window in which an earning rule applies..

- Constraints for `ends_at`: Time when the rule stops applying. Omit for no end time.
- Constraints for `starts_at`: Earliest time the rule applies. Omit for no start time.
- Constraints for `timezone`: IANA timezone used for display. The timestamps are absolute.

### PromotionSchedule variant 2

anyOf variant 2: Declared schema LoyaltyEarningScheduleRequest. Replaced as a whole: send every schedule field you want to keep..

- Constraints for `ends_at`: Time when the rule stops applying. minLength: `1`.
- Constraints for `starts_at`: Earliest time the rule applies. minLength: `1`.
- Constraints for `timezone`: IANA timezone used for display.

### PromotionSchedule variant 3

anyOf variant 3: Declared schema PromotionSchedule. When a promotion is active, with a start time, an end time, and the time zone it was entered in..

- Constraints for `ends_at`: Time after which the promotion can no longer apply, as an absolute RFC3339 timestamp. Omitted when it has no end time. minLength: `1`.
- Constraints for `starts_at`: Earliest time the promotion can apply, as an absolute RFC3339 timestamp. Omitted when it has no start time. minLength: `1`.
- Constraints for `timezone`: IANA zone the schedule was entered in, used for display. starts_at and ends_at are absolute timestamps, so this does not change when the promotion starts or ends.

### PromotionSchedule variant 4

anyOf variant 4: Declared schema PromotionScheduleRequest. When a promotion is active, with a start time, an end time, and the time zone it was entered in..

- Constraints for `ends_at`: Time after which the promotion can no longer apply, as an absolute RFC3339 timestamp. Omitted when it has no end time. minLength: `1`.
- Constraints for `starts_at`: Earliest time the promotion can apply, as an absolute RFC3339 timestamp. Omitted when it has no start time. minLength: `1`.
- Constraints for `timezone`: IANA zone the schedule was entered in, used for display. starts_at and ends_at are absolute timestamps, so this does not change when the promotion starts or ends.


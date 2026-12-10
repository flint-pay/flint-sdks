[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyEarningSchedulePreviousAttributesInput



Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `ends_at` | Optional | string or null | Time when the rule stops applying. Omit for no end time. `ends_at`: [declared alternatives](../models/LoyaltyEarningSchedulePreviousAttributesInput.md#loyaltyearningschedulepreviousattributesinputends_at). |
| `starts_at` | Optional | string or null | Earliest time the rule applies. Omit for no start time. `starts_at`: [declared alternatives](../models/LoyaltyEarningSchedulePreviousAttributesInput.md#loyaltyearningschedulepreviousattributesinputstarts_at). |
| `timezone` | Optional | string or null | IANA timezone used for display. The timestamps are absolute. `timezone`: [declared alternatives](../models/LoyaltyEarningSchedulePreviousAttributesInput.md#loyaltyearningschedulepreviousattributesinputtimezone). |

### LoyaltyEarningSchedulePreviousAttributesInput.ends_at

### LoyaltyEarningSchedulePreviousAttributesInput.ends_at variant 1

anyOf variant 1: Time when the rule stops applying. Omit for no end time..

- Value shape: string. Time when the rule stops applying. Omit for no end time. Time when the rule stops applying. Omit for no end time. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### LoyaltyEarningSchedulePreviousAttributesInput.ends_at variant 2

anyOf variant 2.

- Value shape: null. Time when the rule stops applying. Omit for no end time. 

### LoyaltyEarningSchedulePreviousAttributesInput.starts_at

### LoyaltyEarningSchedulePreviousAttributesInput.starts_at variant 1

anyOf variant 1: Earliest time the rule applies. Omit for no start time..

- Value shape: string. Earliest time the rule applies. Omit for no start time. Earliest time the rule applies. Omit for no start time. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### LoyaltyEarningSchedulePreviousAttributesInput.starts_at variant 2

anyOf variant 2.

- Value shape: null. Earliest time the rule applies. Omit for no start time. 

### LoyaltyEarningSchedulePreviousAttributesInput.timezone

### LoyaltyEarningSchedulePreviousAttributesInput.timezone variant 1

anyOf variant 1: IANA timezone used for display. The timestamps are absolute..

- Value shape: string. IANA timezone used for display. The timestamps are absolute. IANA timezone used for display. The timestamps are absolute. minLength: `1`. maxLength: `255`. 

### LoyaltyEarningSchedulePreviousAttributesInput.timezone variant 2

anyOf variant 2.

- Value shape: null. IANA timezone used for display. The timestamps are absolute. 


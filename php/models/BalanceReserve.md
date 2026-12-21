[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BalanceReserve

The Flint-managed reserve for this balance currency.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `explanation` | Required | string | Flint's explanation to the merchant for the reserve. |
| `policy` | Optional | object and ([BalanceReservePolicyFixed](../models/BalanceReservePolicyFixed.md#balancereservepolicyfixed) or [BalanceReservePolicyRolling](../models/BalanceReservePolicyRolling.md#balancereservepolicyrolling)) | The active reserve terms. Omitted once the policy stops and remaining funds are awaiting release. Active fixed or rolling reserve terms. Read scheduled_releases for release times assigned to funds already held. `policy`: [declared alternatives](../models/BalanceReserve.md#balancereservepolicy). |
| `reserved_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The portion of reserve_money held under this Flint-managed reserve. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `scheduled_releases` | Required | Array of [BalanceReserveRelease](../models/BalanceReserveRelease.md#balancereserverelease) | Amounts due for release, earliest first, with one entry per release instant. An empty array means no releases are scheduled. `scheduled_releases[]`: [field definitions](../models/BalanceReserve.md#balancereservescheduled_releases). |

### BalanceReserve.policy

The active reserve terms. Omitted once the policy stops and remaining funds are awaiting release. Active fixed or rolling reserve terms. Read scheduled_releases for release times assigned to funds already held.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount_money` | Conditional | [MoneyValue](../models/MoneyValue.md#moneyvalue) | The positive amount specified by the fixed reserve policy. Monetary amount represented as integer minor units plus an ISO 4217 currency code. The positive amount specified by the fixed reserve policy. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `amount_money`: [field definitions](../models/BalanceReserve.md#balancereservepolicyamount_money). |
| `hold_days` | Conditional | integer | Number of days each new amount is scheduled to stay in reserve under the rolling policy. Format: `int32`. minimum: `3`. maximum: `180`. |
| `percent` | Conditional | integer | Whole percentage of each eligible payment set aside under the rolling policy. Format: `int32`. minimum: `1`. maximum: `100`. multipleOf: `0.0001`. |
| `release_at` | Conditional | string | The fixed policy's scheduled release instant in UTC. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `type` | Required | string | How the reserve is funded. Values: `"fixed"`, `"rolling"`. |

### BalanceReserve.policy variant 1: `type` = `"fixed"`

oneOf with type: "fixed": Active fixed or rolling reserve terms. Read scheduled_releases for release times assigned to funds already held..

- Required: `amount_money`, `release_at`.
- Optional: `hold_days`, `percent`.
- Constraints for `type`: Values: `"fixed"`.

### BalanceReserve.policy variant 2: `type` = `"rolling"`

oneOf with type: "rolling": Active fixed or rolling reserve terms. Read scheduled_releases for release times assigned to funds already held..

- Required: `hold_days`, `percent`.
- Optional: `amount_money`, `release_at`.
- Constraints for `type`: Values: `"rolling"`.

### BalanceReserve.policy.amount_money

The positive amount specified by the fixed reserve policy. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](BalanceReservePolicyRollingAmountMoney.md#balancereservepolicyrollingamountmoney).

### BalanceReserve.scheduled_releases[]

An amount scheduled for release from the Flint-managed reserve.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `release_at` | Required | string | Scheduled release instant in UTC. Use the current balance or a later event to see whether funds are still held. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `scheduled_amount_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Amount scheduled for release at this instant. Monetary amount represented as integer minor units plus an ISO 4217 currency code. Amount scheduled for release at this instant. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `scheduled_amount_money`: [field definitions](../models/BalanceReserve.md#balancereservescheduled_releasesscheduled_amount_money). |

### BalanceReserve.scheduled_releases[].scheduled_amount_money

Amount scheduled for release at this instant. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](BalanceReservePolicyRollingAmountMoney.md#balancereservepolicyrollingamountmoney).


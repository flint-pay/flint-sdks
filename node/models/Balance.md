[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## Balance

Current balances for one currency at observed_at. Available and pending amounts are separate buckets and can be negative. Reserve and held amounts are excluded from available_money.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `available_by_source_type` | Optional | Map of [MoneyValue](../models/MoneyValue.md#moneyvalue) | Signed available amounts grouped by balance source type. Keys are an open set. US accounts use `card` and `bank_account`. A complete breakdown adds up to `available_money`. Funds set aside for a payout reduce `available_money` and the payout's source amount by the same amount. If a payout has no recorded source type, Flint uses `card`. If that source is absent from the breakdown, Flint deducts from the largest source amount, breaking ties by source name. `available_by_source_type{}`: [field definitions](../models/Balance.md#balanceavailable_by_source_type). |
| `available_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Signed amount available for payouts. Excludes `reserve_money` and `held_money`. Separate from `pending_money`. Signed monetary amount represented as integer minor units plus an ISO 4217 currency code. `available_money`: [field definitions](../models/Balance.md#balanceavailable_money). |
| `balance_id` | Required | string | Stable identifier of this currency's balance. Example: `"bal_01KEZF7C00DE593X12REV5EFHZ"`. |
| `currency` | Required | string | ISO 4217 currency code. minLength: `3`. maxLength: `3`. pattern: `^[A-Z]{3}$`. Example: `"USD"`. |
| `held_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Funds set aside for payouts that haven't been debited from your balance yet. They aren't payable and aren't included in `available_money`. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `held_money`: [field definitions](../models/Balance.md#balanceheld_money). |
| `merchant_id` | Required | string | Merchant whose balance this is. Example: `"mer_01KEZF7C00KPYH1DDFPCCX3B6E"`. |
| `observed_at` | Required | string | When Flint observed these amounts, as an RFC 3339 UTC instant at second precision. Stored balances retain their observation time; a fresh provider read uses the time of that read. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `payouts_enabled` | Required | boolean | Whether payouts are ready for this balance currency, including an active default payout destination and account readiness. While it is false, payments can still succeed, and their funds wait in your balance. |
| `pending_by_source_type` | Optional | Map of [MoneyValue](../models/MoneyValue.md#moneyvalue) | Signed pending amounts grouped by balance source type. Keys are an open set; US accounts use card and bank_account. When supplied as a complete breakdown, entries sum to pending_money. These amounts are separate from available_by_source_type. `pending_by_source_type{}`: [field definitions](../models/Balance.md#balanceavailable_by_source_type). |
| `pending_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Signed amount awaiting availability. Separate from available_money; pending_by_source_type breaks down this amount when source details are supplied. Signed monetary amount represented as integer minor units plus an ISO 4217 currency code. `pending_money`: [field definitions](../models/Balance.md#balancepending_money). |
| `reserve` | Optional | [BalanceReserve](../models/BalanceReserve.md#balancereserve) | Current Flint-managed reserve terms and the funds held from the balance observation. Omitted when there is no active policy or remaining reserve funds. The Flint-managed reserve for this balance currency. |
| `reserve_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Total amount held in reserve, including reserve.reserved_money when present. Separate from available_money and held_money. Monetary amount represented as integer minor units plus an ISO 4217 currency code. `reserve_money`: [field definitions](../models/Balance.md#balancereserve_money). |

### Balance.available_by_source_type{}

Signed monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](AnalyticsOverview.md#analyticsoverviewdisputed_money).

### Balance.available_money

Signed amount available for payouts. Excludes `reserve_money` and `held_money`. Separate from `pending_money`. Signed monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](AnalyticsOverview.md#analyticsoverviewdisputed_money).

### Balance.held_money

Funds set aside for payouts that haven't been debited from your balance yet. They aren't payable and aren't included in `available_money`. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

### Balance.pending_by_source_type{}

Field definitions: [Balance.available_by_source_type{}](../models/Balance.md#balanceavailable_by_source_type).

### Balance.pending_money

Signed amount awaiting availability. Separate from available_money; pending_by_source_type breaks down this amount when source details are supplied. Signed monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](AnalyticsOverview.md#analyticsoverviewdisputed_money).

### Balance.reserve_money

Total amount held in reserve, including reserve.reserved_money when present. Separate from available_money and held_money. Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).


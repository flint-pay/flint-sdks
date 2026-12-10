[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## AnalyticsOverview

Succeeded payments are selected by capture time. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies. 





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `currencies` | Required | Array of string | Currencies of succeeded payments captured in the period, qualifying refunds that succeeded in the period, and the refund, fee return, and dispute balance movements counted in fees_money and disputed_money, regardless of the currency filter. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.  |
| `currency` | Required | string | ISO 4217 currency for amounts and payment counts. Defaults to the merchant's default currency. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.  minLength: `3`. maxLength: `3`. pattern: `^[A-Z]{3}$`. Example: `"USD"`. |
| `disputed_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Money disputes took from your balance in the period, including dispute fees, minus money that dispute reversals returned in the period, selected by when each balance movement occurred. Negative when reversals returned more than disputes took. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.  Signed monetary amount represented as integer minor units plus an ISO 4217 currency code. `disputed_money`: [field definitions](../models/AnalyticsOverview.md#analyticsoverviewdisputed_money). |
| `fees_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Fees on the payments counted in gross_volume_money, as your balance recorded them: Flint's processing fee, add-on fees such as automatic tax and invoice or subscription collection, a partner app's platform fee, and your processor's fee when it bills your account directly. Fees returned to you in the period, such as a platform fee refunded with a refund, are subtracted, so the value can be negative. Refunds don't return processing fees. Dispute fees are in disputed_money. Flint billing, such as monthly products and event fees, isn't included. A payment whose fees your balance hasn't recorded yet adds nothing; fees_pending_payments_count counts them. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.  Signed monetary amount represented as integer minor units plus an ISO 4217 currency code. `fees_money`: [field definitions](../models/AnalyticsOverview.md#analyticsoverviewfees_money). |
| `fees_pending_payments_count` | Required | integer | Payments counted in payments_count whose fees your balance hasn't recorded yet, so fees_money and net_volume_money leave them out. A payment captured moments ago, or one from before your balance history finished importing, can be pending. Usually 0. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.  Format: `int64`. |
| `gross_volume_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Sum of captured amounts for succeeded payments captured in the period, in currency. Excludes gift card and store credit redemptions. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.  Monetary amount represented as integer minor units plus an ISO 4217 currency code. `gross_volume_money`: [field definitions](../models/AnalyticsOverview.md#analyticsoverviewgross_volume_money). |
| `net_volume_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | gross_volume_money minus refunded_money, fees_money, and disputed_money. Amounts you pass to other sellers with payment splits aren't subtracted. Can be negative. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.  Signed monetary amount represented as integer minor units plus an ISO 4217 currency code. `net_volume_money`: [field definitions](../models/AnalyticsOverview.md#analyticsoverviewnet_volume_money). |
| `new_customers_count` | Required | integer | Customers selected by customer created_at in the period, across all currencies. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.  Format: `int64`. |
| `payments_count` | Required | integer | Succeeded payments captured in the period, restricted to currency. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.  Format: `int64`. |
| `period_end_at` | Required | string | Exclusive resolved end instant. Omitted or future request ends resolve to the request time truncated to the second. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.  Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `period_start_at` | Required | string | Inclusive start instant. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.  Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `refunded_money` | Required | [MoneyValue](../models/MoneyValue.md#moneyvalue) | Amount refunded to original payment methods, in currency, based on when the refund succeeded, regardless of when the payment was captured. Excludes amounts returned as gift card value or store credit. Each qualifying part of a split refund counts once. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.  Monetary amount represented as integer minor units plus an ISO 4217 currency code. `refunded_money`: [field definitions](../models/AnalyticsOverview.md#analyticsoverviewrefunded_money). |

### AnalyticsOverview.disputed_money

Money disputes took from your balance in the period, including dispute fees, minus money that dispute reversals returned in the period, selected by when each balance movement occurred. Negative when reversals returned more than disputes took. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.  Signed monetary amount represented as integer minor units plus an ISO 4217 currency code.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `amount` | Required | integer string | Signed amount in the currency's minor unit, such as cents for USD. Use an integer string (decimal digits), not a floating-point number. Format: `int64`. |
| `currency` | Required | string | Three-letter uppercase ISO 4217 currency code for this amount, such as USD. minLength: `3`. maxLength: `3`. pattern: `^[A-Z]{3}$`. |

### AnalyticsOverview.fees_money

Fees on the payments counted in gross_volume_money, as your balance recorded them: Flint's processing fee, add-on fees such as automatic tax and invoice or subscription collection, a partner app's platform fee, and your processor's fee when it bills your account directly. Fees returned to you in the period, such as a platform fee refunded with a refund, are subtracted, so the value can be negative. Refunds don't return processing fees. Dispute fees are in disputed_money. Flint billing, such as monthly products and event fees, isn't included. A payment whose fees your balance hasn't recorded yet adds nothing; fees_pending_payments_count counts them. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.  Signed monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](#analyticsoverviewdisputed_money).

### AnalyticsOverview.gross_volume_money

Sum of captured amounts for succeeded payments captured in the period, in currency. Excludes gift card and store credit redemptions. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.  Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).

### AnalyticsOverview.net_volume_money

gross_volume_money minus refunded_money, fees_money, and disputed_money. Amounts you pass to other sellers with payment splits aren't subtracted. Can be negative. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.  Signed monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](#analyticsoverviewdisputed_money).

### AnalyticsOverview.refunded_money

Amount refunded to original payment methods, in currency, based on when the refund succeeded, regardless of when the payment was captured. Excludes amounts returned as gift card value or store credit. Each qualifying part of a split refund counts once. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.  Monetary amount represented as integer minor units plus an ISO 4217 currency code.

Field definitions: [shared fields](MoneyValueInput.md#moneyvalueinput).


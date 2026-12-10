[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PayoutSettingsAutomaticIntervalChangeInput

The payout interval Flint will switch to automatically and the payment volume required for the switch.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `interval` | Required | string | Interval Flint switches your payouts to. Currently always daily. Values: `"manual"`, `"daily"`, `"weekly"`, `"monthly"`, `"other"`. |
| `volume_threshold_money` | Required | [MoneyValueInput](../models/MoneyValueInput.md#moneyvalueinput) | Volume of live payments captured in USD that triggers the switch. Monetary amount represented as integer minor units plus an ISO 4217 currency code. |
| `volume_window_days` | Required | integer | Number of days, counting back from now, when live payments captured in USD count toward volume_threshold_money. Format: `int32`. minimum: `1`. |


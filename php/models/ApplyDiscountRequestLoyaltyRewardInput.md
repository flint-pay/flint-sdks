[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ApplyDiscountRequestLoyaltyRewardInput

The `Loyalty reward` variant of `ApplyDiscountRequest`.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `expected_version` | Optional | integer | Optional order version from the last order read. The mutation fails if the order changed. Format: `int64`. minimum: `1`. |
| `loyalty_reward` | Required | [LoyaltyRewardRefRequestInput](../models/LoyaltyRewardRefRequestInput.md#loyaltyrewardrefrequestinput) | A loyalty reward to apply. Identifies the loyalty reward to apply. |
| `manual` | Optional | [ManualDiscountRequestInput](../models/ManualDiscountRequestInput.md#manualdiscountrequestinput) | A discount you set by hand, with a name and an amount. A discount you apply by hand to an order, with a name, an amount, and the order, line items, or charges it applies to. |
| `promotion` | Optional | [PromotionRefRequestInput](../models/PromotionRefRequestInput.md#promotionrefrequestinput) | The promotion to apply. Identifies the promotion to apply, by promotion code or by promotion ID. |


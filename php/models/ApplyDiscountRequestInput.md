[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ApplyDiscountRequestInput

The request body for: Apply discount.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `expected_version` | Optional | integer | Optional order version from the last order read. The mutation fails if the order changed. Format: `int64`. minimum: `1`. |
| `loyalty_reward` | Conditional | [LoyaltyRewardRefRequestInput](../models/LoyaltyRewardRefRequestInput.md#loyaltyrewardrefrequestinput) | A loyalty reward to apply. Identifies the loyalty reward to apply. |
| `manual` | Conditional | [ManualDiscountRequestInput](../models/ManualDiscountRequestInput.md#manualdiscountrequestinput) | A discount you set by hand, with a name and an amount. A discount you apply by hand to an order, with a name, an amount, and the order, line items, or charges it applies to. |
| `promotion` | Conditional | [PromotionRefRequestInput](../models/PromotionRefRequestInput.md#promotionrefrequestinput) | The promotion to apply. Identifies the promotion to apply, by promotion code or by promotion ID. |

### ApplyDiscountRequestInput variant 1

oneOf ApplyDiscountRequestPromotion: The `Promotion` variant of `ApplyDiscountRequest`..

- Condition: not (at least one(present(`manual`); present(`loyalty_reward`))).
- Required: `promotion`.
- Optional: `loyalty_reward`, `manual`.

### ApplyDiscountRequestInput variant 2

oneOf ApplyDiscountRequestManual: The `Manual` variant of `ApplyDiscountRequest`..

- Condition: not (at least one(present(`promotion`); present(`loyalty_reward`))).
- Required: `manual`.
- Optional: `loyalty_reward`, `promotion`.

### ApplyDiscountRequestInput variant 3

oneOf ApplyDiscountRequestLoyaltyReward: The `Loyalty reward` variant of `ApplyDiscountRequest`..

- Condition: not (at least one(present(`promotion`); present(`manual`))).
- Required: `loyalty_reward`.
- Optional: `manual`, `promotion`.


[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ApplyDiscountRequest

The request body for: Apply discount.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `expected_version` | Optional | integer | Optional order version from the last order read. The mutation fails if the order changed. Format: `int64`. minimum: `1`. |
| `loyalty_reward` | Conditional | [LoyaltyRewardRefRequest](../models/LoyaltyRewardRefRequest.md#loyaltyrewardrefrequest) | A loyalty reward to apply. Identifies the loyalty reward to apply. |
| `manual` | Conditional | [ManualDiscountRequest](../models/ManualDiscountRequest.md#manualdiscountrequest) | A discount you set by hand, with a name and an amount. A discount you apply by hand to an order, with a name, an amount, and the order, line items, or charges it applies to. |
| `promotion` | Conditional | [PromotionRefRequest](../models/PromotionRefRequest.md#promotionrefrequest) | The promotion to apply. Identifies the promotion to apply, by promotion code or by promotion ID. |

### ApplyDiscountRequest variant 1

oneOf ApplyDiscountRequestPromotion: The `Promotion` variant of `ApplyDiscountRequest`..

- Condition: not (at least one(present(`manual`); present(`loyalty_reward`))).
- Required: `promotion`.
- Optional: `loyalty_reward`, `manual`.

### ApplyDiscountRequest variant 2

oneOf ApplyDiscountRequestManual: The `Manual` variant of `ApplyDiscountRequest`..

- Condition: not (at least one(present(`promotion`); present(`loyalty_reward`))).
- Required: `manual`.
- Optional: `loyalty_reward`, `promotion`.

### ApplyDiscountRequest variant 3

oneOf ApplyDiscountRequestLoyaltyReward: The `Loyalty reward` variant of `ApplyDiscountRequest`..

- Condition: not (at least one(present(`promotion`); present(`manual`))).
- Required: `loyalty_reward`.
- Optional: `manual`, `promotion`.


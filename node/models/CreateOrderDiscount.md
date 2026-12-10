[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateOrderDiscount

A manual discount, promotion, or loyalty reward to apply when creating an order.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `loyalty_reward` | Conditional | [LoyaltyRewardRefRequest](../models/LoyaltyRewardRefRequest.md#loyaltyrewardrefrequest) | A loyalty reward to apply. Identifies the loyalty reward to apply. |
| `manual` | Conditional | [ManualDiscountRequest](../models/ManualDiscountRequest.md#manualdiscountrequest) | A discount you set by hand, with a name and an amount. A discount you apply by hand to an order, with a name, an amount, and the order, line items, or charges it applies to. |
| `promotion` | Conditional | [PromotionRefRequest](../models/PromotionRefRequest.md#promotionrefrequest) | The promotion to apply. Identifies the promotion to apply, by promotion code or by promotion ID. |

### CreateOrderDiscount variant 1

oneOf CreateOrderDiscountPromotion: The `Promotion` variant of `CreateOrderDiscount`..

- Condition: not (at least one(present(`manual`); present(`loyalty_reward`))).
- Required: `promotion`.
- Optional: `loyalty_reward`, `manual`.

### CreateOrderDiscount variant 2

oneOf CreateOrderDiscountManual: The `Manual` variant of `CreateOrderDiscount`..

- Condition: not (at least one(present(`promotion`); present(`loyalty_reward`))).
- Required: `manual`.
- Optional: `loyalty_reward`, `promotion`.

### CreateOrderDiscount variant 3

oneOf CreateOrderDiscountLoyaltyReward: The `Loyalty reward` variant of `CreateOrderDiscount`..

- Condition: not (at least one(present(`promotion`); present(`manual`))).
- Required: `loyalty_reward`.
- Optional: `manual`, `promotion`.


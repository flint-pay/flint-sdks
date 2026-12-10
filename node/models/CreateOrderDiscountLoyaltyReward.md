[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CreateOrderDiscountLoyaltyReward

The `Loyalty reward` variant of `CreateOrderDiscount`.





| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `loyalty_reward` | Required | [LoyaltyRewardRefRequest](../models/LoyaltyRewardRefRequest.md#loyaltyrewardrefrequest) | A loyalty reward to apply. Identifies the loyalty reward to apply. |
| `manual` | Optional | [ManualDiscountRequest](../models/ManualDiscountRequest.md#manualdiscountrequest) | A discount you set by hand, with a name and an amount. A discount you apply by hand to an order, with a name, an amount, and the order, line items, or charges it applies to. |
| `promotion` | Optional | [PromotionRefRequest](../models/PromotionRefRequest.md#promotionrefrequest) | The promotion to apply. Identifies the promotion to apply, by promotion code or by promotion ID. |


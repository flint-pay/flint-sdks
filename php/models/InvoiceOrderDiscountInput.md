[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## InvoiceOrderDiscountInput

A promotion or manual discount applied to the invoice's order.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `manual` | Conditional | [ManualDiscountRequestInput](../models/ManualDiscountRequestInput.md#manualdiscountrequestinput) | A fixed discount set by the merchant. A discount you set by hand, with a name and an amount. A fixed discount set by the merchant. A discount you apply by hand to an order, with a name, an amount, and the order, line items, or charges it applies to. A discount you set by hand, with a name and an amount. |
| `promotion` | Conditional | [PromotionRefRequestInput](../models/PromotionRefRequestInput.md#promotionrefrequestinput) | A promotion to apply. The promotion to apply. A promotion to apply. Identifies the promotion to apply, by promotion code or by promotion ID. The promotion to apply. |

### InvoiceOrderDiscountInput variant 1

oneOf CreateOrderDiscountPromotion: The `Promotion` variant of `CreateOrderDiscount`..

- Condition: not (at least one(present(`manual`); present(`loyalty_reward`))).
- Required: `promotion`.
- Optional: `manual`.

### InvoiceOrderDiscountInput variant 2

oneOf CreateOrderDiscountManual: The `Manual` variant of `CreateOrderDiscount`..

- Condition: not (at least one(present(`promotion`); present(`loyalty_reward`))).
- Required: `manual`.
- Optional: `promotion`.


[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BuyerSubscriptionBillingHold

Why billing is delayed. Null when there is no current billing hold. A hold does not mean the card was declined.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `reason` | Required | string | The reported cause of the billing hold. Values: `"payment_account_disconnected"`, `"billing_address_required"`, `"other"`. |


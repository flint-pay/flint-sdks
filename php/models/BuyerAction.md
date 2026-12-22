[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BuyerAction

One thing a buyer can do with an order, subscription, invoice or return they read through /v1/me. Show the actions with is_required as what needs the buyer's attention, and the first available action as the primary action on the resource's page in your account.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `cancel` | Optional | [BuyerCancelActionOptions](../models/BuyerCancelActionOptions.md#buyercancelactionoptions) | Present only on an available cancel action. The cancellation choices this subscription accepts from its buyer. |
| `due_at` | Optional | string | When the buyer needs to act by. Omitted when the action has no deadline, or when the resource's state or the store's policy doesn't allow it. Format: `date-time`. |
| `is_available` | Required | boolean | Whether this session can take the action now. |
| `is_required` | Required | boolean | Whether the store needs the buyer to take the action, such as paying a due invoice. It stays true when the only thing in the way is signing in. |
| `kind` | Required | string | What the action is. Each resource lists its own kinds in a fixed order. New kinds may be added. Ignore kinds you don't recognize. Values: [22 declared values](BuyerActionInput.md#buyeractioninput-kind-values). |
| `pause` | Optional | [BuyerPauseActionOptions](../models/BuyerPauseActionOptions.md#buyerpauseactionoptions) | Present only on an available pause action. The pause lengths this subscription accepts from its buyer. |
| `pay_balance` | Optional | [BuyerPayBalanceActionOptions](../models/BuyerPayBalanceActionOptions.md#buyerpaybalanceactionoptions) | Present only on an available pay_balance action. The return resolutions the buyer can pay now. `pay_balance`: [field definitions](../models/BuyerReturnResponse.md#buyerreturnresponsedatabuyer_actionspay_balance). |
| `retry_payment` | Optional | [BuyerRetryPaymentActionOptions](../models/BuyerRetryPaymentActionOptions.md#buyerretrypaymentactionoptions) | How many payment retries the buyer has left this billing period, and the retry that is running. Present while the subscription is past due, including when the action is unavailable. How many payment retries the buyer has left this billing period, and the retry that is running. `retry_payment`: [field definitions](../models/BuyerReturnResponse.md#buyerreturnresponsedatabuyer_actionsretry_payment). |
| `unavailable_reason` | Optional | string | Why the action can't be taken now. Present exactly when is_available is false. New reasons may be added; show a general message for a reason you don't recognize. Values: [11 declared values](#buyeraction-unavailable_reason-values). |

#### BuyerAction unavailable_reason values

- `"sign_in_required"`
- `"store_policy"`
- `"not_in_state"`
- `"window_closed"`
- `"nothing_to_return"`
- `"collection_unavailable"`
- `"limit_reached"`
- `"delivery_hold"`
- `"in_progress"`
- `"store_unavailable"`
- `"bank_payments_unavailable"`

### BuyerAction.pay_balance

Field definitions: [BuyerReturnResponse.data.buyer_actions[].pay_balance](../models/BuyerReturnResponse.md#buyerreturnresponsedatabuyer_actionspay_balance).

### BuyerAction.retry_payment

Field definitions: [BuyerReturnResponse.data.buyer_actions[].retry_payment](../models/BuyerReturnResponse.md#buyerreturnresponsedatabuyer_actionsretry_payment).


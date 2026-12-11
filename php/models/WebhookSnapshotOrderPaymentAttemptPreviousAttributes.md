[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## WebhookSnapshotOrderPaymentAttemptPreviousAttributes



Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `completed_at` | Optional | string or null | RFC3339 timestamp. `completed_at`: [declared alternatives](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at). |
| `expected_outstanding_money` | Optional | [MoneyValuePreviousAttributes](../models/MoneyValuePreviousAttributes.md#moneyvaluepreviousattributes) or null | The outstanding balance this attempt was started to collect, fixed when it started. For an order that gift cards partly cover, it includes the gift card part. Later changes to the order's balance don't change it, and a resume request that sends `expected_outstanding_money` is compared with this amount. |
| `gift_card_redemptions` | Optional | Array of [PaymentAttemptGiftCardRedemptionPreviousAttributes](../models/PaymentAttemptGiftCardRedemptionPreviousAttributes.md#paymentattemptgiftcardredemptionpreviousattributes) or null | Gift cards this attempt holds or has redeemed, one entry per card. Each amount is reserved while the attempt is open and is taken from the card when the attempt succeeds. A failed or canceled attempt releases it. Empty when no gift card is used. `gift_card_redemptions`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1gift_card_redemptions). |
| `idempotency_key` | Optional | string or null | The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource. Buyer sessions on routes shared with merchants get `null`. `/v1/me` responses do not include this field. `idempotency_key`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1idempotency_key). |
| `is_resumable` | Optional | boolean or null | Whether the attempt can continue through PayOrder with action: resume and this order_payment_attempt_id after any pending client action is complete. If false, check status before starting another payment; the attempt may still be in progress. `is_resumable`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1is_resumable). |
| `last_payment_error` | Optional | [PaymentErrorSummaryPreviousAttributes](../models/PaymentErrorSummaryPreviousAttributes.md#paymenterrorsummarypreviousattributes) or null | The concluded failure of a payment leg that failed this attempt. Absent for non-payment failures. `last_payment_error`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1last_payment_error). |
| `mode` | Optional | string or null | Whether the attempt collects the order's balance, saves a payment method without charging it, or settles the order without a processor payment. Values: `"payment"`, `"setup"`, `"settlement"`. `mode`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1mode). |
| `order_id` | Optional | string or null | The order this payment attempt collects money for or saves a payment method for. `order_id`: [declared alternatives](../models/WebhookSnapshotOrderPaymentAttemptPreviousAttributes.md#webhooksnapshotorderpaymentattemptpreviousattributesorder_id). |
| `order_payment_attempt_id` | Optional | string or null | Unique identifier for this order payment attempt, prefixed `opat_`. `order_payment_attempt_id`: [declared alternatives](../models/WebhookSnapshotOrderPaymentAttemptPreviousAttributes.md#webhooksnapshotorderpaymentattemptpreviousattributesorder_payment_attempt_id). |
| `payment_intents` | Optional | Array of [PaymentAttemptPaymentIntentPreviousAttributes](../models/PaymentAttemptPaymentIntentPreviousAttributes.md#paymentattemptpaymentintentpreviousattributes) or null | The payment intents this attempt collects through, each with its amount, status, tip, and latest error. Empty for an attempt that collects no processor payment, such as a setup, or an order that gift cards or return credit settle alone. `payment_intents`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1payment_intents). |
| `payment_method_save` | Optional | [OrderPaymentAttemptPaymentMethodSavePreviousAttributes](../models/OrderPaymentAttemptPaymentMethodSavePreviousAttributes.md#orderpaymentattemptpaymentmethodsavepreviousattributes) or null | Reports only a checkout buyer's skipped save when the pay request sent save_payment_method: true and the attempt paid without saving the payment method. A merchant save has no entry here; read payment_source.card.payment_method_id on the payment intent. A card typed into checkout and saved has no entry here; read payment_method_save on the checkout session for a card waiting for confirmation. |
| `payment_return_status` | Optional | string or null | Current return outcome from Get order payment attempt. Absent when no return is known. Values: `"pending"`, `"refunded"`, `"authorization_released"`, `"needs_attention"`, `"not_charged"`. `payment_return_status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1payment_return_status). |
| `pending_actions` | Optional | Array of [PendingPaymentActionPreviousAttributes](../models/PendingPaymentActionPreviousAttributes.md#pendingpaymentactionpreviousattributes) or null | Steps the buyer must finish in your client before the attempt can continue, such as authentication. Empty when none is pending. Complete them, then resume the attempt. A step that can't open as a URL isn't listed until you resume with `required_client_action_type`. `pending_actions`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1pending_actions). |
| `required_client_action_type` | Optional | string or null | The `client_action_type` to resume this attempt with. Present while a pending step can't open as a Flint URL. Finish any steps in `pending_actions`, then resume with this type to receive the step. Omitted when no step needs a different type. Values: `"stripe"`. `required_client_action_type`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1required_client_action_type). |
| `started_at` | Optional | string or null | RFC3339 timestamp. `started_at`: [declared alternatives](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at). |
| `status` | Optional | string or null | Where the attempt is in collecting payment or saving a payment method. `partially_succeeded`, `succeeded`, `failed`, `canceled`, and `expired` are final. Values: `"processing"`, `"requires_action"`, `"requires_capture"`, `"partially_succeeded"`, `"succeeded"`, `"failed"`, `"expired"`, `"canceled"`. `status`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1status). |
| `status_reason` | Optional | string or null | Non-payment reason an attempt failed, was canceled, or expired. Failed attempts with an unmapped non-payment reason report other. Canceled and expired attempts include a reason only when it adds information beyond status. New values may be added. Values: [31 declared values](BuyerOrderPaymentAttemptInput.md#buyerorderpaymentattemptinput-status_reason-values). `status_reason`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1status_reason). |
| `supported_actions` | Optional | Array of string or null | Lifecycle actions accepted now. Cancel can be available during collection until a payment leg succeeds. A checkout credential sees only cancel when available. Attempts applying their outcome to the order and terminal attempts list no actions. Items values: `"cancel"`. `supported_actions`: [declared alternatives](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1supported_actions). |

### WebhookSnapshotOrderPaymentAttemptPreviousAttributes.completed_at

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at).

### WebhookSnapshotOrderPaymentAttemptPreviousAttributes.gift_card_redemptions

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.gift_card_redemptions](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1gift_card_redemptions).

### WebhookSnapshotOrderPaymentAttemptPreviousAttributes.idempotency_key

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.idempotency_key](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1idempotency_key).

### WebhookSnapshotOrderPaymentAttemptPreviousAttributes.is_resumable

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.is_resumable](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1is_resumable).

### WebhookSnapshotOrderPaymentAttemptPreviousAttributes.last_payment_error

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.last_payment_error](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1last_payment_error).

### WebhookSnapshotOrderPaymentAttemptPreviousAttributes.mode

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.mode](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1mode).

### WebhookSnapshotOrderPaymentAttemptPreviousAttributes.order_id

### WebhookSnapshotOrderPaymentAttemptPreviousAttributes.order_id variant 1

anyOf variant 1: The order this payment attempt collects money for or saves a payment method for..

- Value shape: string. The order this payment attempt collects money for or saves a payment method for. 

### WebhookSnapshotOrderPaymentAttemptPreviousAttributes.order_id variant 2

anyOf variant 2.

- Value shape: null. The order this payment attempt collects money for or saves a payment method for. 

### WebhookSnapshotOrderPaymentAttemptPreviousAttributes.order_payment_attempt_id

### WebhookSnapshotOrderPaymentAttemptPreviousAttributes.order_payment_attempt_id variant 1

anyOf variant 1: Unique identifier for this order payment attempt, prefixed `opat_`..

- Value shape: string. Unique identifier for this order payment attempt, prefixed `opat_`. 

### WebhookSnapshotOrderPaymentAttemptPreviousAttributes.order_payment_attempt_id variant 2

anyOf variant 2.

- Value shape: null. Unique identifier for this order payment attempt, prefixed `opat_`. 

### WebhookSnapshotOrderPaymentAttemptPreviousAttributes.payment_intents

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_intents](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1payment_intents).

### WebhookSnapshotOrderPaymentAttemptPreviousAttributes.payment_return_status

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.payment_return_status](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1payment_return_status).

### WebhookSnapshotOrderPaymentAttemptPreviousAttributes.pending_actions

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.pending_actions](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1pending_actions).

### WebhookSnapshotOrderPaymentAttemptPreviousAttributes.required_client_action_type

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.required_client_action_type](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1required_client_action_type).

### WebhookSnapshotOrderPaymentAttemptPreviousAttributes.started_at

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at).

### WebhookSnapshotOrderPaymentAttemptPreviousAttributes.status

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.status](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1status).

### WebhookSnapshotOrderPaymentAttemptPreviousAttributes.status_reason

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.status_reason](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1status_reason).

### WebhookSnapshotOrderPaymentAttemptPreviousAttributes.supported_actions

Declared alternatives: [CheckoutSessionPlacedEvent.data fields 1.previous_attributes.active_payment_attempt variant 1.supported_actions](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1previous_attributesactive_payment_attempt-variant-1supported_actions).


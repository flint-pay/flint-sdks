[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutSessionUpdatedInstalledMerchantsEventData

The resource snapshot recorded for this event and rendered at the delivery API version.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `actor` | Optional | [ReturnActor](../models/ReturnActor.md#returnactor) | Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. `actor`: [field definitions](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor). |
| `object` | Required | [CheckoutSessionUpdatedInstalledMerchantsEventDataObject](../models/CheckoutSessionUpdatedInstalledMerchantsEventDataObject.md#checkoutsessionupdatedinstalledmerchantseventdataobject) | The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit these fields: `can_place_on_account`, `on_account_unavailable_reason`, `on_account_terms`, `custom_field_values`, `url`, `recovery_payment_attempt_id`, `recovery_expires_at`, `can_identify_customer`, `can_apply_customer_prices`, `can_retry_refunded_signup`, `can_save_payment_method`, `save_payment_method_types`, `save_payment_method_requires_verification`, `pay_to_new_address_requires_verification`, `can_save_payment_method_with_phone`, `payment_method_save`, `customer_prefill`, `merchant_support`, `merchant_name`, `show_flint_mark`, `merchant_logo`, `merchant_icon`, `payment_link_image`, `platform_fee`, `customer_account_url`. `object`: [field definitions](../models/CheckoutSessionUpdatedInstalledMerchantsEventData.md#checkoutsessionupdatedinstalledmerchantseventdataobject-fields-1). |
| `previous_attributes` | Optional | [CheckoutSessionUpdatedInstalledMerchantsEventDataPreviousAttributes](../models/CheckoutSessionUpdatedInstalledMerchantsEventDataPreviousAttributes.md#checkoutsessionupdatedinstalledmerchantseventdatapreviousattributes) | Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. |

### CheckoutSessionUpdatedInstalledMerchantsEventData.actor

Field definitions: [ApiKeyCreatedEvent.data fields 1.actor](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor).

### CheckoutSessionUpdatedInstalledMerchantsEventData.object fields 1

The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit these fields: `can_place_on_account`, `on_account_unavailable_reason`, `on_account_terms`, `custom_field_values`, `url`, `recovery_payment_attempt_id`, `recovery_expires_at`, `can_identify_customer`, `can_apply_customer_prices`, `can_retry_refunded_signup`, `can_save_payment_method`, `save_payment_method_types`, `save_payment_method_requires_verification`, `pay_to_new_address_requires_verification`, `can_save_payment_method_with_phone`, `payment_method_save`, `customer_prefill`, `merchant_support`, `merchant_name`, `show_flint_mark`, `merchant_logo`, `merchant_icon`, `payment_link_image`, `platform_fee`, `customer_account_url`.

Field definitions: [shared fields](CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1object).

### CheckoutSessionUpdatedInstalledMerchantsEventData.object fields 1.active_payment_attempt

Field definitions: [CheckoutSessionPlacedEvent.data fields 1.object.active_payment_attempt](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1objectactive_payment_attempt).

### CheckoutSessionUpdatedInstalledMerchantsEventData.object fields 1.buyer_contact

Field definitions: [CheckoutSessionResponse.data.buyer_contact](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatabuyer_contact).

### CheckoutSessionUpdatedInstalledMerchantsEventData.object fields 1.custom_field_answers[]

Declared alternatives: [OrderResponse.data.custom_field_answers[]](../models/OrderResponse.md#orderresponsedatacustom_field_answers).

### CheckoutSessionUpdatedInstalledMerchantsEventData.object fields 1.customer

Declared alternatives: [DisputeResponse.data.customer](../models/DisputeResponse.md#disputeresponsedatacustomer).

### CheckoutSessionUpdatedInstalledMerchantsEventData.object fields 1.delivery

Field definitions: [CheckoutSessionResponse.data.delivery](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatadelivery).

### CheckoutSessionUpdatedInstalledMerchantsEventData.object fields 1.gift_card_challenge

Field definitions: [CheckoutSessionResponse.data.gift_card_challenge](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatagift_card_challenge).

### CheckoutSessionUpdatedInstalledMerchantsEventData.object fields 1.inventory_availability

Field definitions: [CheckoutSessionResponse.data.inventory_availability](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatainventory_availability).

### CheckoutSessionUpdatedInstalledMerchantsEventData.object fields 1.invoice

Declared alternatives: [OrderResponse.data.invoice](../models/OrderResponse.md#orderresponsedatainvoice).

### CheckoutSessionUpdatedInstalledMerchantsEventData.object fields 1.metadata

Field definitions: [OrderResponse.data.charges[].metadata](../models/OrderResponse.md#orderresponsedatachargesmetadata).

### CheckoutSessionUpdatedInstalledMerchantsEventData.object fields 1.order

Declared alternatives: [DisputeResponse.data.order](../models/DisputeResponse.md#disputeresponsedataorder).

### CheckoutSessionUpdatedInstalledMerchantsEventData.object fields 1.payment_intents[]

Field definitions: [OrderResponse.data.payment_intents[]](../models/OrderResponse.md#orderresponsedatapayment_intents).

### CheckoutSessionUpdatedInstalledMerchantsEventData.object fields 1.payment_link

Declared alternatives: [CheckoutSessionResponse.data.payment_link](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatapayment_link).

### CheckoutSessionUpdatedInstalledMerchantsEventData.object fields 1.platform_fee_rule

Field definitions: [CheckoutSessionResponse.data.platform_fee_rule](../models/CheckoutSessionResponse.md#checkoutsessionresponsedataplatform_fee_rule).

### CheckoutSessionUpdatedInstalledMerchantsEventData.object fields 1.redirects

Field definitions: [CheckoutSessionResponse.data.redirects](../models/CheckoutSessionResponse.md#checkoutsessionresponsedataredirects).

### CheckoutSessionUpdatedInstalledMerchantsEventData.object fields 1.refunds[]

Field definitions: [CheckoutSessionPlacedEvent.data fields 1.object.refunds[]](../models/CheckoutSessionPlacedEvent.md#checkoutsessionplacedeventdata-fields-1objectrefunds).

### CheckoutSessionUpdatedInstalledMerchantsEventData.object fields 1.subscription_terms

Field definitions: [CheckoutSessionResponse.data.subscription_terms](../models/CheckoutSessionResponse.md#checkoutsessionresponsedatasubscription_terms).


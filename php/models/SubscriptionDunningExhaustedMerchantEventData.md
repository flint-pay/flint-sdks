[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## SubscriptionDunningExhaustedMerchantEventData

The resource snapshot recorded for this event and rendered at the delivery API version.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `actor` | Optional | [SubscriptionDunningExhaustedMerchantEventDataActor](../models/SubscriptionDunningExhaustedMerchantEventDataActor.md#subscriptiondunningexhaustedmerchanteventdataactor) | Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. `actor`: [field definitions](../models/SubscriptionDunningExhaustedMerchantEventData.md#subscriptiondunningexhaustedmerchanteventdataactor-fields-1). |
| `object` | Required | [SubscriptionDunningExhaustedMerchantEventDataObject](../models/SubscriptionDunningExhaustedMerchantEventDataObject.md#subscriptiondunningexhaustedmerchanteventdataobject) | The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. `object`: [field definitions](../models/SubscriptionDunningExhaustedMerchantEventData.md#subscriptiondunningexhaustedmerchanteventdataobject-fields-1). |
| `previous_attributes` | Optional | [SubscriptionDunningExhaustedMerchantEventDataPreviousAttributes](../models/SubscriptionDunningExhaustedMerchantEventDataPreviousAttributes.md#subscriptiondunningexhaustedmerchanteventdatapreviousattributes) | Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. |

### SubscriptionDunningExhaustedMerchantEventData.actor fields 1

Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID.

Field definitions: [shared fields](ReturnActorInput.md#returnactorinput).

### SubscriptionDunningExhaustedMerchantEventData.object fields 1

The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields.

Field definitions: [shared fields](SubscriptionActivatedMerchantEventData.md#subscriptionactivatedmerchanteventdataobject-fields-1).

### SubscriptionDunningExhaustedMerchantEventData.object fields 1.billing_hold

Field definitions: [SubscriptionResponse.data.billing_hold](../models/SubscriptionResponse.md#subscriptionresponsedatabilling_hold).

### SubscriptionDunningExhaustedMerchantEventData.object fields 1.cancellation_details

Field definitions: [SubscriptionResponse.data.cancellation_details](../models/SubscriptionResponse.md#subscriptionresponsedatacancellation_details).

### SubscriptionDunningExhaustedMerchantEventData.object fields 1.customer

Declared alternatives: [DisputeResponse.data.customer](../models/DisputeResponse.md#disputeresponsedatacustomer).

### SubscriptionDunningExhaustedMerchantEventData.object fields 1.delivery

Field definitions: [SubscriptionResponse.data.delivery](../models/SubscriptionResponse.md#subscriptionresponsedatadelivery).

### SubscriptionDunningExhaustedMerchantEventData.object fields 1.delivery_hold

Field definitions: [SubscriptionResponse.data.delivery_hold](../models/SubscriptionResponse.md#subscriptionresponsedatadelivery_hold).

### SubscriptionDunningExhaustedMerchantEventData.object fields 1.end_after

Declared alternatives: [SubscriptionResponse.data.end_after](../models/SubscriptionResponse.md#subscriptionresponsedataend_after).

### SubscriptionDunningExhaustedMerchantEventData.object fields 1.gift_recipient

Declared alternatives: [SubscriptionResponse.data.gift_recipient](../models/SubscriptionResponse.md#subscriptionresponsedatagift_recipient).

### SubscriptionDunningExhaustedMerchantEventData.object fields 1.inventory_wait

Field definitions: [SubscriptionResponse.data.inventory_wait](../models/SubscriptionResponse.md#subscriptionresponsedatainventory_wait).

### SubscriptionDunningExhaustedMerchantEventData.object fields 1.last_payment_error

Field definitions: [SubscriptionResponse.data.last_payment_error](../models/SubscriptionResponse.md#subscriptionresponsedatalast_payment_error).

### SubscriptionDunningExhaustedMerchantEventData.object fields 1.line_items[]

Field definitions: [SubscriptionResponse.data.line_items[]](../models/SubscriptionResponse.md#subscriptionresponsedataline_items).

### SubscriptionDunningExhaustedMerchantEventData.object fields 1.metadata

Field definitions: [OrderResponse.data.charges[].metadata](../models/OrderResponse.md#orderresponsedatachargesmetadata).

### SubscriptionDunningExhaustedMerchantEventData.object fields 1.payment_method

Declared alternatives: [SubscriptionResponse.data.payment_method](../models/SubscriptionResponse.md#subscriptionresponsedatapayment_method).

### SubscriptionDunningExhaustedMerchantEventData.object fields 1.platform_fee_rule

Field definitions: [SubscriptionResponse.data.platform_fee_rule](../models/SubscriptionResponse.md#subscriptionresponsedataplatform_fee_rule).

### SubscriptionDunningExhaustedMerchantEventData.object fields 1.promotions[]

Field definitions: [SubscriptionResponse.data.promotions[]](../models/SubscriptionResponse.md#subscriptionresponsedatapromotions).

### SubscriptionDunningExhaustedMerchantEventData.object fields 1.scheduled_plan_change

Declared alternatives: [SubscriptionResponse.data.scheduled_plan_change](../models/SubscriptionResponse.md#subscriptionresponsedatascheduled_plan_change).

### SubscriptionDunningExhaustedMerchantEventData.object fields 1.scheduled_promotions[]

Field definitions: [SubscriptionResponse.data.promotions[]](../models/SubscriptionResponse.md#subscriptionresponsedatapromotions).

### SubscriptionDunningExhaustedMerchantEventData.object fields 1.service_location

Field definitions: [SubscriptionResponse.data.service_location](../models/SubscriptionResponse.md#subscriptionresponsedataservice_location).

### SubscriptionDunningExhaustedMerchantEventData.object fields 1.subscription_plan

Declared alternatives: [SubscriptionResponse.data.subscription_plan](../models/SubscriptionResponse.md#subscriptionresponsedatasubscription_plan).

### SubscriptionDunningExhaustedMerchantEventData.object fields 1.upcoming_delivery_hold

Field definitions: [SubscriptionResponse.data.upcoming_delivery_hold](../models/SubscriptionResponse.md#subscriptionresponsedataupcoming_delivery_hold).


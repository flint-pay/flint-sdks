[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ReturnResolutionUpdatedInstalledMerchantsEventData

The resource snapshot recorded for this event and rendered at the delivery API version.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `actor` | Optional | [ReturnActor](../models/ReturnActor.md#returnactor) | Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. `actor`: [field definitions](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor). |
| `object` | Required | [ReturnResolutionUpdatedInstalledMerchantsEventDataObject](../models/ReturnResolutionUpdatedInstalledMerchantsEventDataObject.md#returnresolutionupdatedinstalledmerchantseventdataobject) | The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit these fields: `dispute_covered_money`. `object`: [field definitions](../models/ReturnResolutionUpdatedInstalledMerchantsEventData.md#returnresolutionupdatedinstalledmerchantseventdataobject-fields-1). |
| `previous_attributes` | Optional | [ReturnResolutionUpdatedInstalledMerchantsEventDataPreviousAttributes](../models/ReturnResolutionUpdatedInstalledMerchantsEventDataPreviousAttributes.md#returnresolutionupdatedinstalledmerchantseventdatapreviousattributes) | Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. |

### ReturnResolutionUpdatedInstalledMerchantsEventData.actor

Field definitions: [ApiKeyCreatedEvent.data fields 1.actor](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor).

### ReturnResolutionUpdatedInstalledMerchantsEventData.object fields 1

The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit these fields: `dispute_covered_money`.

Field definitions: [shared fields](ReturnResolutionCreatedMerchantEventData.md#returnresolutioncreatedmerchanteventdataobject-fields-1).

### ReturnResolutionUpdatedInstalledMerchantsEventData.object fields 1.adjustments[]

Field definitions: [CancelReturnResponse.data.return_resolutions[].adjustments[]](../models/CancelReturnResponse.md#cancelreturnresponsedatareturn_resolutionsadjustments).

### ReturnResolutionUpdatedInstalledMerchantsEventData.object fields 1.canceled_by

Field definitions: [CancelReturnResponse.data.return_resolutions[].canceled_by](../models/CancelReturnResponse.md#cancelreturnresponsedatareturn_resolutionscanceled_by).

### ReturnResolutionUpdatedInstalledMerchantsEventData.object fields 1.confirmed_by

Field definitions: [CancelReturnResponse.data.return_resolutions[].confirmed_by](../models/CancelReturnResponse.md#cancelreturnresponsedatareturn_resolutionsconfirmed_by).

### ReturnResolutionUpdatedInstalledMerchantsEventData.object fields 1.created_by

Field definitions: [CancelReturnResponse.data.return_resolutions[].created_by](../models/CancelReturnResponse.md#cancelreturnresponsedatareturn_resolutionscreated_by).

### ReturnResolutionUpdatedInstalledMerchantsEventData.object fields 1.execution_blockers[]

Field definitions: [CancelReturnResponse.data.return_resolutions[].execution_blockers[]](../models/CancelReturnResponse.md#cancelreturnresponsedatareturn_resolutionsexecution_blockers).

### ReturnResolutionUpdatedInstalledMerchantsEventData.object fields 1.line_items[]

Field definitions: [CancelReturnResponse.data.return_resolutions[].line_items[]](../models/CancelReturnResponse.md#cancelreturnresponsedatareturn_resolutionsline_items).

### ReturnResolutionUpdatedInstalledMerchantsEventData.object fields 1.metadata

Field definitions: [OrderResponse.data.charges[].metadata](../models/OrderResponse.md#orderresponsedatachargesmetadata).

### ReturnResolutionUpdatedInstalledMerchantsEventData.object fields 1.payment_intents[]

Field definitions: [OrderResponse.data.payment_intents[]](../models/OrderResponse.md#orderresponsedatapayment_intents).

### ReturnResolutionUpdatedInstalledMerchantsEventData.object fields 1.refunds[]

Field definitions: [WebhookSnapshotReturnResolution.refunds[]](../models/WebhookSnapshotReturnResolution.md#webhooksnapshotreturnresolutionrefunds).

### ReturnResolutionUpdatedInstalledMerchantsEventData.object fields 1.replacement_line_items[]

Field definitions: [CancelReturnResponse.data.return_resolutions[].replacement_line_items[]](../models/CancelReturnResponse.md#cancelreturnresponsedatareturn_resolutionsreplacement_line_items).

### ReturnResolutionUpdatedInstalledMerchantsEventData.object fields 1.replacement_order

Declared alternatives: [CancelReturnResponse.data.return_resolutions[].replacement_order](../models/CancelReturnResponse.md#cancelreturnresponsedatareturn_resolutionsreplacement_order).


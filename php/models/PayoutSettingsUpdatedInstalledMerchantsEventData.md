[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## PayoutSettingsUpdatedInstalledMerchantsEventData

The resource snapshot recorded for this event and rendered at the delivery API version.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `actor` | Optional | [ReturnActor](../models/ReturnActor.md#returnactor) | Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. `actor`: [field definitions](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor). |
| `object` | Required | [PayoutSettingsUpdatedInstalledMerchantsEventDataObject](../models/PayoutSettingsUpdatedInstalledMerchantsEventDataObject.md#payoutsettingsupdatedinstalledmerchantseventdataobject) | The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit these fields: `automatic_interval_change`. `object`: [field definitions](../models/PayoutSettingsUpdatedInstalledMerchantsEventData.md#payoutsettingsupdatedinstalledmerchantseventdataobject-fields-1). |
| `previous_attributes` | Optional | [PayoutSettingsUpdatedInstalledMerchantsEventDataPreviousAttributes](../models/PayoutSettingsUpdatedInstalledMerchantsEventDataPreviousAttributes.md#payoutsettingsupdatedinstalledmerchantseventdatapreviousattributes) | Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. |

### PayoutSettingsUpdatedInstalledMerchantsEventData.actor

Field definitions: [ApiKeyCreatedEvent.data fields 1.actor](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor).

### PayoutSettingsUpdatedInstalledMerchantsEventData.object fields 1

The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit these fields: `automatic_interval_change`.

Field definitions: [shared fields](PayoutSettingsUpdatedMerchantEventData.md#payoutsettingsupdatedmerchanteventdataobject-fields-1).

### PayoutSettingsUpdatedInstalledMerchantsEventData.object fields 1.next_actions[]

Field definitions: [DisputeResponse.meta.warnings[].next_actions[]](../models/DisputeResponse.md#disputeresponsemetawarningsnext_actions).


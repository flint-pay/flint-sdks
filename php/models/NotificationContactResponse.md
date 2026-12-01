[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## NotificationContactResponse

A response containing `NotificationContact` data.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | [NotificationContact](../models/NotificationContact.md#notificationcontact) | Resource, collection, or operation result returned by this request. An email address that receives the merchant's notifications once confirmed. Contacts are shared across live mode and every sandbox. `data`: [field definitions](../models/NotificationContactResponse.md#notificationcontactresponsedata). |
| `meta` | Optional | [ResponseMeta](../models/ResponseMeta.md#responsemeta) | Additional information about this response. Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings. `meta`: [field definitions](../models/DisputeResponse.md#disputeresponsemeta). |
| `request_id` | Required | string | Identifier of this API request, used to correlate logs and support requests. maxLength: `128`. pattern: `^req_[0-9A-HJKMNP-TV-Z]{26}$`. |

### NotificationContactResponse.data

Resource, collection, or operation result returned by this request. An email address that receives the merchant's notifications once confirmed. Contacts are shared across live mode and every sandbox.

Field definitions: [shared fields](NotificationContactInput.md#notificationcontactinput).

### NotificationContactResponse.meta

Field definitions: [DisputeResponse.meta](../models/DisputeResponse.md#disputeresponsemeta).


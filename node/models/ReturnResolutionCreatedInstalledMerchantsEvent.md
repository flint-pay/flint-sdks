[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## ReturnResolutionCreatedInstalledMerchantsEvent

The `return_resolution.created` webhook payload for the `installed_merchants` event source.

Fields shared by partner webhook payloads.



| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `api_version` | Required | string | API version used to render this delivery attempt. The older of the event version and the endpoint version when the attempt runs, with default resolved to the merchant pin. Format: `date`. Example: `"2026-08-02"`. |
| `created_at` | Required | string | When Flint recorded the event. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `data` | Required | object | The resource snapshot recorded for this event and rendered at the delivery API version. `data`: [field definitions](../models/ReturnResolutionCreatedInstalledMerchantsEvent.md#returnresolutioncreatedinstalledmerchantseventdata). |
| `event_source` | Required | string | The origin of the event. Selects the webhook envelope and the fields in source. Values: `"installed_merchants"`. |
| `event_type` | Required | string | The resource change or condition this event announces. Values: `"return_resolution.created"`. |
| `partner_app_id` | Required | string | ID of the partner app that owns the receiving endpoint. Example: `"papp_01KEZF7C00Y8VMXYZ1GNPP3WHV"`. |
| `payload_version` | Required | integer | 2 for every current event. 1 only for an event queued before 2026-10-16 and delivered afterwards, which keeps its previous data shape. Values: `1`, `2`. |
| `source` | Required | [WebhookEventSource](../models/WebhookEventSource.md#webhookeventsource) and object | The merchant and partner app install this event concerns, with environment details for installed-merchant events. The merchant and partner app install the event concerns. Environment fields are present for installed-merchant events. `source`: [field definitions](../models/BalanceTransactionCreatedInstalledMerchantsEvent.md#balancetransactioncreatedinstalledmerchantseventsource). |
| `test` | Required | boolean | true for a synthetic event sent from the test-events endpoint, false otherwise. |
| `webhook_event_id` | Required | string | Stable ID of the recorded webhook event, shared by its delivery attempts. Example: `"whev_01KEZF7C00362MS3HV970TRZGS"`. |

### ReturnResolutionCreatedInstalledMerchantsEvent.data

The resource snapshot recorded for this event and rendered at the delivery API version.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `actor` | Optional | [ReturnActor](../models/ReturnActor.md#returnactor) | Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. |
| `object` | Required | object and [WebhookReturnResolution](../models/WebhookReturnResolution.md#webhookreturnresolution) | The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The return resolution snapshot, without expansions. `object`: [field definitions](../models/ReturnResolutionCreatedInstalledMerchantsEvent.md#returnresolutioncreatedinstalledmerchantseventdataobject). |
| `previous_attributes` | Optional | object | Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. |

### ReturnResolutionCreatedInstalledMerchantsEvent.data.object

The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The return resolution snapshot, without expansions.

Field definitions: [shared fields](WebhookReturnResolution.md#webhookreturnresolution).

### ReturnResolutionCreatedInstalledMerchantsEvent.data.object.buyer_payment_amount_money

Field definitions: [BuyerReturnResolution.buyer_payment_amount_money](../models/BuyerReturnResolution.md#buyerreturnresolutionbuyer_payment_amount_money).

### ReturnResolutionCreatedInstalledMerchantsEvent.data.object.buyer_refund_amount_money

Field definitions: [BuyerReturnResolution.buyer_refund_amount_money](../models/BuyerReturnResolution.md#buyerreturnresolutionbuyer_refund_amount_money).

### ReturnResolutionCreatedInstalledMerchantsEvent.data.object.credit_adjustment_money

Field definitions: [BuyerReturnResolution.credit_adjustment_money](../models/BuyerReturnResolution.md#buyerreturnresolutioncredit_adjustment_money).

### ReturnResolutionCreatedInstalledMerchantsEvent.data.object.deduction_money

Field definitions: [BuyerReturnResolution.deduction_money](../models/BuyerReturnResolution.md#buyerreturnresolutiondeduction_money).

### ReturnResolutionCreatedInstalledMerchantsEvent.data.object.dispute_covered_money

Declared alternatives: [ReturnResolution.dispute_covered_money](../models/ReturnResolution.md#returnresolutiondispute_covered_money).

### ReturnResolutionCreatedInstalledMerchantsEvent.data.object.metadata

Field definitions: [CheckoutSession.metadata](../models/CheckoutSession.md#checkoutsessionmetadata).

### ReturnResolutionCreatedInstalledMerchantsEvent.data.object.replacement_total_money

Field definitions: [BuyerReturnResolution.replacement_total_money](../models/BuyerReturnResolution.md#buyerreturnresolutionreplacement_total_money).

### ReturnResolutionCreatedInstalledMerchantsEvent.data.object.returned_total_money

Field definitions: [BuyerReturnResolution.returned_total_money](../models/BuyerReturnResolution.md#buyerreturnresolutionreturned_total_money).

### ReturnResolutionCreatedInstalledMerchantsEvent.source

Field definitions: [BalanceTransactionCreatedInstalledMerchantsEvent.source](../models/BalanceTransactionCreatedInstalledMerchantsEvent.md#balancetransactioncreatedinstalledmerchantseventsource).


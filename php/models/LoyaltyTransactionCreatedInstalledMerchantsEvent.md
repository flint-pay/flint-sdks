[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyTransactionCreatedInstalledMerchantsEvent

The `loyalty_transaction.created` webhook payload for the `installed_merchants` event source.

Fields shared by partner webhook payloads.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `api_version` | Required | string | API version used to render this delivery attempt. The older of the event version and the endpoint version when the attempt runs, with default resolved to the merchant pin. Format: `date`. |
| `created_at` | Required | string | When Flint recorded the event. Format: `date-time`. |
| `data` | Required | [LoyaltyTransactionCreatedInstalledMerchantsEventData](../models/LoyaltyTransactionCreatedInstalledMerchantsEventData.md#loyaltytransactioncreatedinstalledmerchantseventdata) | The resource snapshot recorded for this event and rendered at the delivery API version. `data`: [field definitions](../models/LoyaltyTransactionCreatedInstalledMerchantsEvent.md#loyaltytransactioncreatedinstalledmerchantseventdata-fields-1). |
| `event_source` | Required | string | The origin of the event. Selects the webhook envelope and the fields in source. Values: `"installed_merchants"`. |
| `event_type` | Required | string | The resource change or condition this event announces. Values: `"loyalty_transaction.created"`. |
| `partner_app_id` | Required | string | ID of the partner app that owns the receiving endpoint. |
| `payload_version` | Required | integer | 2 for every current event. 1 only for an event queued before 2026-10-16 and delivered afterwards, which keeps its previous data shape. Values: `1`, `2`. |
| `source` | Required | [LoyaltyTransactionCreatedInstalledMerchantsEventSource](../models/LoyaltyTransactionCreatedInstalledMerchantsEventSource.md#loyaltytransactioncreatedinstalledmerchantseventsource) | The merchant and partner app install this event concerns, with environment details for installed-merchant events. The merchant and partner app install the event concerns. Environment fields are present for installed-merchant events. `source`: [field definitions](../models/LoyaltyTransactionCreatedInstalledMerchantsEvent.md#loyaltytransactioncreatedinstalledmerchantseventsource-fields-1). |
| `test` | Required | boolean | true for a synthetic event sent from the test-events endpoint, false otherwise. |
| `webhook_event_id` | Required | string | Stable ID of the recorded webhook event, shared by its delivery attempts. |

### LoyaltyTransactionCreatedInstalledMerchantsEvent.data fields 1

The resource snapshot recorded for this event and rendered at the delivery API version.

Field definitions: [shared fields](LoyaltyTransactionCreatedMerchantEvent.md#loyaltytransactioncreatedmerchanteventdata-fields-1).

### LoyaltyTransactionCreatedInstalledMerchantsEvent.data fields 1.actor

Field definitions: [ApiKeyCreatedEvent.data fields 1.actor](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor).

### LoyaltyTransactionCreatedInstalledMerchantsEvent.data fields 1.object

Field definitions: [LoyaltyTransactionCreatedMerchantEvent.data fields 1.object](../models/LoyaltyTransactionCreatedMerchantEvent.md#loyaltytransactioncreatedmerchanteventdata-fields-1object).

### LoyaltyTransactionCreatedInstalledMerchantsEvent.source fields 1

The merchant and partner app install this event concerns, with environment details for installed-merchant events. The merchant and partner app install the event concerns. Environment fields are present for installed-merchant events.

Field definitions: [shared fields](BalanceTransactionCreatedInstalledMerchantsEventInput.md#balancetransactioncreatedinstalledmerchantseventinputsource).


[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CustomDomainArchivedEvent

The `custom_domain.archived` webhook payload for the `merchant` event source.

Fields shared by merchant webhook payloads.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `api_version` | Required | string | API version used to render this delivery attempt. The older of the event version and the endpoint version when the attempt runs, with default resolved to the merchant pin. Format: `date`. |
| `created_at` | Required | string | When Flint recorded the event. Format: `date-time`. |
| `data` | Required | [CustomDomainArchivedEventData](../models/CustomDomainArchivedEventData.md#customdomainarchivedeventdata) | The resource snapshot recorded for this event and rendered at the delivery API version. `data`: [field definitions](../models/CustomDomainArchivedEvent.md#customdomainarchivedeventdata-fields-1). |
| `event_source` | Required | string | The origin of the event. Selects the webhook envelope and the fields in source. Values: `"merchant"`. |
| `event_type` | Required | string | The resource change or condition this event announces. Values: `"custom_domain.archived"`. |
| `merchant_id` | Required | string | ID of the merchant this resource belongs to. |
| `mode` | Required | string | Environment used for this resource or request. Values: `"test"`, `"live"`. |
| `payload_version` | Required | integer | 2 for every current event. 1 only for an event queued before 2026-10-16 and delivered afterwards, which keeps its previous data shape. Values: `1`, `2`. |
| `request` | Required | [CustomDomainArchivedEventRequest](../models/CustomDomainArchivedEventRequest.md#customdomainarchivedeventrequest) or null | The originating request. `null` when the event has no originating request ID. |
| `sandbox_id` | Optional | string | Public sandbox ID for this event. Present exactly when mode is test; omitted in live mode. |
| `test` | Required | boolean | true for a synthetic event sent from the test-events endpoint, false otherwise. |
| `webhook_event_id` | Required | string | Stable ID of the recorded webhook event, shared by its delivery attempts. |

### CustomDomainArchivedEvent.data fields 1

The resource snapshot recorded for this event and rendered at the delivery API version.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `actor` | Optional | [ReturnActor](../models/ReturnActor.md#returnactor) | Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. `actor`: [field definitions](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor). |
| `object` | Required | object | The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. `object`: [field definitions](../models/CustomDomainArchivedEvent.md#customdomainarchivedeventdata-fields-1object). |
| `previous_attributes` | Optional | object | Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. `previous_attributes`: [field definitions](../models/CustomDomainArchivedEvent.md#customdomainarchivedeventdata-fields-1previous_attributes). |

### CustomDomainArchivedEvent.data fields 1.actor

Field definitions: [ApiKeyCreatedEvent.data fields 1.actor](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor).

### CustomDomainArchivedEvent.data fields 1.object

The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields.

Field definitions: [shared fields](CustomDomain.md#customdomain).

### CustomDomainArchivedEvent.data fields 1.previous_attributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

Field definitions: [shared fields](CustomDomainArchivedEventDataPreviousAttributes.md#customdomainarchivedeventdatapreviousattributes).

### CustomDomainArchivedEvent.data fields 1.previous_attributes.active_payment_attempt_count

### CustomDomainArchivedEvent.data fields 1.previous_attributes.active_payment_attempt_count variant 1

anyOf variant 1: Payment attempts in progress on this checkout hostname. `null` when `type` is `customer_account`..

- Value shape: integer. Payment attempts in progress on this checkout hostname. `null` when `type` is `customer_account`. Payment attempts in progress on this checkout hostname. `null` when `type` is `customer_account`. Format: `int64`. 

### CustomDomainArchivedEvent.data fields 1.previous_attributes.active_payment_attempt_count variant 2

anyOf variant 2.

- Value shape: null. Payment attempts in progress on this checkout hostname. `null` when `type` is `customer_account`. 

### CustomDomainArchivedEvent.data fields 1.previous_attributes.created_at

### CustomDomainArchivedEvent.data fields 1.previous_attributes.created_at variant 1

anyOf variant 1: When this domain resource was created, in RFC3339 format..

- Value shape: string. When this domain resource was created, in RFC3339 format. When this domain resource was created, in RFC3339 format. Format: `date-time`. 

### CustomDomainArchivedEvent.data fields 1.previous_attributes.created_at variant 2

anyOf variant 2.

- Value shape: null. When this domain resource was created, in RFC3339 format. 

### CustomDomainArchivedEvent.data fields 1.previous_attributes.custom_domain_id

### CustomDomainArchivedEvent.data fields 1.previous_attributes.custom_domain_id variant 1

anyOf variant 1: Flint custom domain ID..

- Value shape: string. Flint custom domain ID. 

### CustomDomainArchivedEvent.data fields 1.previous_attributes.custom_domain_id variant 2

anyOf variant 2.

- Value shape: null. Flint custom domain ID. 

### CustomDomainArchivedEvent.data fields 1.previous_attributes.dns_records

### CustomDomainArchivedEvent.data fields 1.previous_attributes.dns_records variant 1

anyOf variant 1: DNS records to add for setup or verification. For an archived hostname, records that can be deleted..

- Value shape: Array of [CustomDomainDNSRecordPreviousAttributes](../models/CustomDomainDNSRecordPreviousAttributes.md#customdomaindnsrecordpreviousattributes). DNS records to add for setup or verification. For an archived hostname, records that can be deleted. 

### CustomDomainArchivedEvent.data fields 1.previous_attributes.dns_records variant 2

anyOf variant 2.

- Value shape: null. DNS records to add for setup or verification. For an archived hostname, records that can be deleted. 

### CustomDomainArchivedEvent.data fields 1.previous_attributes.hostname

### CustomDomainArchivedEvent.data fields 1.previous_attributes.hostname variant 1

anyOf variant 1: Configured hostname, normalized to lowercase without a trailing dot..

- Value shape: string. Configured hostname, normalized to lowercase without a trailing dot. 

### CustomDomainArchivedEvent.data fields 1.previous_attributes.hostname variant 2

anyOf variant 2.

- Value shape: null. Configured hostname, normalized to lowercase without a trailing dot. 

### CustomDomainArchivedEvent.data fields 1.previous_attributes.last_checked_at

### CustomDomainArchivedEvent.data fields 1.previous_attributes.last_checked_at variant 1

anyOf variant 1: When the domain was last checked, in RFC3339 format; `null` when no check time is available..

- Value shape: string. When the domain was last checked, in RFC3339 format; `null` when no check time is available. When the domain was last checked, in RFC3339 format; `null` when no check time is available. Format: `date-time`. 

### CustomDomainArchivedEvent.data fields 1.previous_attributes.last_checked_at variant 2

anyOf variant 2.

- Value shape: null. When the domain was last checked, in RFC3339 format; `null` when no check time is available. 

### CustomDomainArchivedEvent.data fields 1.previous_attributes.payment_method_domain_id

### CustomDomainArchivedEvent.data fields 1.previous_attributes.payment_method_domain_id variant 1

anyOf variant 1: Payment method domain associated with this hostname. `null` when none is reported..

- Value shape: string. Payment method domain associated with this hostname. `null` when none is reported. 

### CustomDomainArchivedEvent.data fields 1.previous_attributes.payment_method_domain_id variant 2

anyOf variant 2.

- Value shape: null. Payment method domain associated with this hostname. `null` when none is reported. 

### CustomDomainArchivedEvent.data fields 1.previous_attributes.redirect_expires_at

### CustomDomainArchivedEvent.data fields 1.previous_attributes.redirect_expires_at variant 1

anyOf variant 1: End of the redirect window for an archived hostname. After archive, dns_records lists records you can delete. `null` when the hostname isn't archived..

- Value shape: string. End of the redirect window for an archived hostname. After archive, dns_records lists records you can delete. `null` when the hostname isn't archived. End of the redirect window for an archived hostname. After archive, dns_records lists records you can delete. `null` when the hostname isn't archived. Format: `date-time`. 

### CustomDomainArchivedEvent.data fields 1.previous_attributes.redirect_expires_at variant 2

anyOf variant 2.

- Value shape: null. End of the redirect window for an archived hostname. After archive, dns_records lists records you can delete. `null` when the hostname isn't archived. 

### CustomDomainArchivedEvent.data fields 1.previous_attributes.status

### CustomDomainArchivedEvent.data fields 1.previous_attributes.status variant 1

anyOf variant 1: Current setup and availability state of the hostname. Archived domains retain their resource identity..

- Value shape: string. Current setup and availability state of the hostname. Archived domains retain their resource identity. Values: `"provisioning"`, `"active"`, `"attention_required"`, `"inactive"`, `"archived"`.

### CustomDomainArchivedEvent.data fields 1.previous_attributes.status variant 2

anyOf variant 2.

- Value shape: null. Current setup and availability state of the hostname. Archived domains retain their resource identity. 

### CustomDomainArchivedEvent.data fields 1.previous_attributes.status_reason

### CustomDomainArchivedEvent.data fields 1.previous_attributes.status_reason variant 1

anyOf variant 1: Machine-readable detail for the current status. An active checkout hostname reports payment_methods_pending when its wallets are unavailable. Null when the hostname is archived or has no status detail..

- Value shape: string. Machine-readable detail for the current status. An active checkout hostname reports payment_methods_pending when its wallets are unavailable. Null when the hostname is archived or has no status detail. Values: `"dns_record_missing"`, `"dns_record_mismatch"`, `"ownership_record_missing"`, `"ownership_record_mismatch"`, `"caa_record_blocks_certificate"`, `"proxied_by_another_provider"`, `"certificate_pending"`, `"payment_methods_pending"`, `"custom_domains_inactive"`, `"other"`, `null`.

### CustomDomainArchivedEvent.data fields 1.previous_attributes.status_reason variant 2

anyOf variant 2.

- Value shape: null. Machine-readable detail for the current status. An active checkout hostname reports payment_methods_pending when its wallets are unavailable. Null when the hostname is archived or has no status detail. 

### CustomDomainArchivedEvent.data fields 1.previous_attributes.type

### CustomDomainArchivedEvent.data fields 1.previous_attributes.type variant 1

anyOf variant 1: Whether the hostname serves checkout pages or the customer account Flint hosts..

- Value shape: string. Whether the hostname serves checkout pages or the customer account Flint hosts. Values: `"checkout"`, `"customer_account"`.

### CustomDomainArchivedEvent.data fields 1.previous_attributes.type variant 2

anyOf variant 2.

- Value shape: null. Whether the hostname serves checkout pages or the customer account Flint hosts. 

### CustomDomainArchivedEvent.data fields 1.previous_attributes.updated_at

### CustomDomainArchivedEvent.data fields 1.previous_attributes.updated_at variant 1

anyOf variant 1: When this domain resource was last updated, in RFC3339 format..

- Value shape: string. When this domain resource was last updated, in RFC3339 format. When this domain resource was last updated, in RFC3339 format. Format: `date-time`. 

### CustomDomainArchivedEvent.data fields 1.previous_attributes.updated_at variant 2

anyOf variant 2.

- Value shape: null. When this domain resource was last updated, in RFC3339 format. 


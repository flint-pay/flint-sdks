[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## TaxConnectionUpdatedEvent

The `tax_connection.updated` webhook payload for the `merchant` event source.

Fields shared by merchant webhook payloads.



| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `api_version` | Required | string | API version used to render this delivery attempt. The older of the event version and the endpoint version when the attempt runs, with default resolved to the merchant pin. Format: `date`. Example: `"2026-08-02"`. |
| `created_at` | Required | string | When Flint recorded the event. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `data` | Required | object | The resource snapshot recorded for this event and rendered at the delivery API version. `data`: [field definitions](../models/TaxConnectionUpdatedEvent.md#taxconnectionupdatedeventdata). |
| `event_source` | Required | string | The origin of the event. Selects the webhook envelope and the fields in source. Values: `"merchant"`. |
| `event_type` | Required | string | The resource change or condition this event announces. Values: `"tax_connection.updated"`. |
| `merchant_id` | Required | string | ID of the merchant this resource belongs to. Example: `"mer_01KEZF7C00KPYH1DDFPCCX3B6E"`. |
| `mode` | Required | string | Environment used for this resource or request. Values: `"test"`, `"live"`. |
| `payload_version` | Required | integer | 2 for every current event. 1 only for an event queued before 2026-10-16 and delivered afterwards, which keeps its previous data shape. Values: `1`, `2`. |
| `request` | Required | object or null | The originating request. `null` when the event has no originating request ID. `request`: [field definitions](../models/ApiKeyCreatedEvent.md#apikeycreatedeventrequest). |
| `sandbox_id` | Optional | string | Public sandbox ID for this event. Present exactly when mode is test; omitted in live mode. Example: `"test_01KEZF7C00JC77HTMTB2XHNPE0"`. |
| `test` | Required | boolean | true for a synthetic event sent from the test-events endpoint, false otherwise. |
| `webhook_event_id` | Required | string | Stable ID of the recorded webhook event, shared by its delivery attempts. Example: `"whev_01KEZF7C00362MS3HV970TRZGS"`. |

### TaxConnectionUpdatedEvent.data

The resource snapshot recorded for this event and rendered at the delivery API version.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `actor` | Optional | [ReturnActor](../models/ReturnActor.md#returnactor) | Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. |
| `object` | Required | object | The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. `object`: [field definitions](../models/TaxConnectionUpdatedEvent.md#taxconnectionupdatedeventdataobject). |
| `previous_attributes` | Optional | object | Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. `previous_attributes`: [field definitions](../models/TaxConnectionUpdatedEvent.md#taxconnectionupdatedeventdataprevious_attributes). |

### TaxConnectionUpdatedEvent.data.object

The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `coverage` | Required | Array of [TaxCountryCoverage](../models/TaxCountryCoverage.md#taxcountrycoverage) | Countries and categories where automatic tax calculates tax, independent of your registrations. Outside it, automatic tax records zero tax, or refuses the sale when you hold a registration in effect for the destination. |
| `created_at` | Optional | string | When the connection record was created. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `disclosure` | Required | [TaxConnectionDisclosure](../models/TaxConnectionDisclosure.md#taxconnectiondisclosure) | Current statements the seller must agree to before connecting. Ordered seller disclosure rendered with the merchant's effective automatic tax fee. |
| `legal_address` | Required | [Address](../models/Address.md#address) or null | Business address used as the tax origin. Before live connect, Flint uses processor-verified onboarding details. If Stripe does not share the legal address, Flint can use a Stripe customer support address with a city, state, and postal code in the account's country. After live connect, it uses the tax account snapshot. In sandboxes, uses an explicit legal_address supplied at connect, otherwise verified live details or the merchant profile, and retains the attested snapshot for retries and reconnects. `null` when no address is available. |
| `legal_business_name` | Optional | string | Legal business name verified by the payment processor, which can differ from the merchant-entered Merchant.business_name. Before connect, comes from verified onboarding details; once connected, comes from the tax account snapshot. In sandboxes, uses verified live details when available, otherwise the merchant profile, and retains the connected snapshot. Omitted when no name is available. |
| `seller_attestation` | Required | [TaxConnectionSellerAttestation](../models/TaxConnectionSellerAttestation.md#taxconnectionsellerattestation) or null | The seller's recorded agreement to the disclosure. `null` when no connect has recorded one. |
| `status` | Required | string | Whether automatic tax is connected and can calculate tax. Values: `"not_connected"`, `"provisioning"`, `"active"`, `"attention_required"`, `"disabled"`. |
| `status_reason` | Required | string or null | Machine-readable detail for `not_connected` or `attention_required`. `null` when no reason applies. Unknown reasons normalize to `other`. Values: [14 declared values](TaxConnection.md#taxconnection-status_reason-values). |
| `supported_actions` | Required | Array of string | Lists connect when setup can complete, including by supplying legal_address in test mode and disconnect when automatic tax can be turned off, based on the connection state for every credential. An empty array means neither action is available. Performing either action requires settings.write. Items values: `"connect"`, `"disconnect"`. |
| `tax_connection_id` | Optional | string | Flint tax connection ID. Present once the first registration or connection creates a record. Example: `"tcn_01KEZF7C007Y42FMVNHV3P27QN"`. |
| `updated_at` | Optional | string | When the connection record's public state last changed. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `version` | Optional | integer | Current resource version. Send as expected_version to reject a write based on an older version. Format: `uint64`. minimum: `1`. |

### TaxConnectionUpdatedEvent.data.previous_attributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `coverage` | Optional | Array of [TaxCountryCoveragePreviousAttributes](../models/TaxCountryCoveragePreviousAttributes.md#taxcountrycoveragepreviousattributes) or null | Countries and categories where automatic tax calculates tax, independent of your registrations. Outside it, automatic tax records zero tax, or refuses the sale when you hold a registration in effect for the destination. `coverage`: [declared alternatives](../models/TaxConnectionUpdatedEvent.md#taxconnectionupdatedeventdataprevious_attributescoverage). |
| `created_at` | Optional | string or null | When the connection record was created. `created_at`: [declared alternatives](../models/TaxConnectionUpdatedEvent.md#taxconnectionupdatedeventdataprevious_attributescreated_at). |
| `disclosure` | Optional | [TaxConnectionDisclosurePreviousAttributes](../models/TaxConnectionDisclosurePreviousAttributes.md#taxconnectiondisclosurepreviousattributes) or null | Current statements the seller must agree to before connecting. |
| `legal_address` | Optional | [AddressPreviousAttributes](../models/AddressPreviousAttributes.md#addresspreviousattributes) or null | Business address used as the tax origin. Before live connect, Flint uses processor-verified onboarding details. If Stripe does not share the legal address, Flint can use a Stripe customer support address with a city, state, and postal code in the account's country. After live connect, it uses the tax account snapshot. In sandboxes, uses an explicit legal_address supplied at connect, otherwise verified live details or the merchant profile, and retains the attested snapshot for retries and reconnects. `null` when no address is available. |
| `legal_business_name` | Optional | string or null | Legal business name verified by the payment processor, which can differ from the merchant-entered Merchant.business_name. Before connect, comes from verified onboarding details; once connected, comes from the tax account snapshot. In sandboxes, uses verified live details when available, otherwise the merchant profile, and retains the connected snapshot. Omitted when no name is available. `legal_business_name`: [declared alternatives](../models/TaxConnectionUpdatedEvent.md#taxconnectionupdatedeventdataprevious_attributeslegal_business_name). |
| `seller_attestation` | Optional | [TaxConnectionSellerAttestationPreviousAttributes](../models/TaxConnectionSellerAttestationPreviousAttributes.md#taxconnectionsellerattestationpreviousattributes) or null | The seller's recorded agreement to the disclosure. `null` when no connect has recorded one. |
| `status` | Optional | string or null | Whether automatic tax is connected and can calculate tax. Values: `"not_connected"`, `"provisioning"`, `"active"`, `"attention_required"`, `"disabled"`. `status`: [declared alternatives](../models/TaxConnectionUpdatedEvent.md#taxconnectionupdatedeventdataprevious_attributesstatus). |
| `status_reason` | Optional | string or null | Machine-readable detail for `not_connected` or `attention_required`. `null` when no reason applies. Unknown reasons normalize to `other`. Values: [14 declared values](TaxConnection.md#taxconnection-status_reason-values). `status_reason`: [declared alternatives](../models/TaxConnectionUpdatedEvent.md#taxconnectionupdatedeventdataprevious_attributesstatus_reason). |
| `supported_actions` | Optional | Array of string or null | Lists connect when setup can complete, including by supplying legal_address in test mode and disconnect when automatic tax can be turned off, based on the connection state for every credential. An empty array means neither action is available. Performing either action requires settings.write. Items values: `"connect"`, `"disconnect"`. `supported_actions`: [declared alternatives](../models/TaxConnectionUpdatedEvent.md#taxconnectionupdatedeventdataprevious_attributessupported_actions). |
| `tax_connection_id` | Optional | string or null | Flint tax connection ID. Present once the first registration or connection creates a record. `tax_connection_id`: [declared alternatives](../models/TaxConnectionUpdatedEvent.md#taxconnectionupdatedeventdataprevious_attributestax_connection_id). |
| `updated_at` | Optional | string or null | When the connection record's public state last changed. `updated_at`: [declared alternatives](../models/TaxConnectionUpdatedEvent.md#taxconnectionupdatedeventdataprevious_attributesupdated_at). |
| `version` | Optional | integer or null | Current resource version. Send as expected_version to reject a write based on an older version. `version`: [declared alternatives](../models/TaxConnectionUpdatedEvent.md#taxconnectionupdatedeventdataprevious_attributesversion). |

### TaxConnectionUpdatedEvent.data.previous_attributes.coverage

### TaxConnectionUpdatedEvent.data.previous_attributes.coverage variant 1

anyOf variant 1: Countries and categories where automatic tax calculates tax, independent of your registrations. Outside it, automatic tax records zero tax, or refuses the sale when you hold a registration in effect for the destination..

- Value shape: Array of [TaxCountryCoveragePreviousAttributes](../models/TaxCountryCoveragePreviousAttributes.md#taxcountrycoveragepreviousattributes). Countries and categories where automatic tax calculates tax, independent of your registrations. Outside it, automatic tax records zero tax, or refuses the sale when you hold a registration in effect for the destination. 

### TaxConnectionUpdatedEvent.data.previous_attributes.coverage variant 2

anyOf variant 2.

- Value shape: null. Countries and categories where automatic tax calculates tax, independent of your registrations. Outside it, automatic tax records zero tax, or refuses the sale when you hold a registration in effect for the destination. 

### TaxConnectionUpdatedEvent.data.previous_attributes.created_at

### TaxConnectionUpdatedEvent.data.previous_attributes.created_at variant 1

anyOf variant 1: When the connection record was created..

- Value shape: string. When the connection record was created. When the connection record was created. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### TaxConnectionUpdatedEvent.data.previous_attributes.created_at variant 2

anyOf variant 2.

- Value shape: null. When the connection record was created. 

### TaxConnectionUpdatedEvent.data.previous_attributes.legal_business_name

### TaxConnectionUpdatedEvent.data.previous_attributes.legal_business_name variant 1

anyOf variant 1: Legal business name verified by the payment processor, which can differ from the merchant-entered Merchant.business_name. Before connect, comes from verified onboarding details; once connected, comes from the tax account snapshot. In sandboxes, uses verified live details when available, otherwise the merchant profile, and retains the connected snapshot. Omitted when no name is available..

- Value shape: string. Legal business name verified by the payment processor, which can differ from the merchant-entered Merchant.business_name. Before connect, comes from verified onboarding details; once connected, comes from the tax account snapshot. In sandboxes, uses verified live details when available, otherwise the merchant profile, and retains the connected snapshot. Omitted when no name is available. 

### TaxConnectionUpdatedEvent.data.previous_attributes.legal_business_name variant 2

anyOf variant 2.

- Value shape: null. Legal business name verified by the payment processor, which can differ from the merchant-entered Merchant.business_name. Before connect, comes from verified onboarding details; once connected, comes from the tax account snapshot. In sandboxes, uses verified live details when available, otherwise the merchant profile, and retains the connected snapshot. Omitted when no name is available. 

### TaxConnectionUpdatedEvent.data.previous_attributes.status

### TaxConnectionUpdatedEvent.data.previous_attributes.status variant 1

anyOf variant 1: Whether automatic tax is connected and can calculate tax..

- Value shape: string. Whether automatic tax is connected and can calculate tax. Values: `"not_connected"`, `"provisioning"`, `"active"`, `"attention_required"`, `"disabled"`.

### TaxConnectionUpdatedEvent.data.previous_attributes.status variant 2

anyOf variant 2.

- Value shape: null. Whether automatic tax is connected and can calculate tax. 

### TaxConnectionUpdatedEvent.data.previous_attributes.status_reason

### TaxConnectionUpdatedEvent.data.previous_attributes.status_reason variant 1

anyOf variant 1: Machine-readable detail for `not_connected` or `attention_required`. `null` when no reason applies. Unknown reasons normalize to `other`..

- Value shape: string. Machine-readable detail for `not_connected` or `attention_required`. `null` when no reason applies. Unknown reasons normalize to `other`. Values: `"not_offered"`, `"business_address_required"`, `"onboarding_required"`, `"seller_origin_unsupported"`, `"tax_category_required"`, `"registration_required"`, `"temporarily_unavailable"`, `"setup_incomplete"`, `"registration_rejected"`, `"business_details_changed"`, `"support_required"`, `"disconnected"`, `"other"`, `null`.

### TaxConnectionUpdatedEvent.data.previous_attributes.status_reason variant 2

anyOf variant 2.

- Value shape: null. Machine-readable detail for `not_connected` or `attention_required`. `null` when no reason applies. Unknown reasons normalize to `other`. 

### TaxConnectionUpdatedEvent.data.previous_attributes.supported_actions

### TaxConnectionUpdatedEvent.data.previous_attributes.supported_actions variant 1

anyOf variant 1: Lists connect when setup can complete, including by supplying legal_address in test mode and disconnect when automatic tax can be turned off, based on the connection state for every credential. An empty array means neither action is available. Performing either action requires settings.write..

- Value shape: Array of string. Lists connect when setup can complete, including by supplying legal_address in test mode and disconnect when automatic tax can be turned off, based on the connection state for every credential. An empty array means neither action is available. Performing either action requires settings.write. Items values: `"connect"`, `"disconnect"`.

### TaxConnectionUpdatedEvent.data.previous_attributes.supported_actions variant 2

anyOf variant 2.

- Value shape: null. Lists connect when setup can complete, including by supplying legal_address in test mode and disconnect when automatic tax can be turned off, based on the connection state for every credential. An empty array means neither action is available. Performing either action requires settings.write. 

### TaxConnectionUpdatedEvent.data.previous_attributes.tax_connection_id

### TaxConnectionUpdatedEvent.data.previous_attributes.tax_connection_id variant 1

anyOf variant 1: Flint tax connection ID. Present once the first registration or connection creates a record..

- Value shape: string. Flint tax connection ID. Present once the first registration or connection creates a record. Flint tax connection ID. Present once the first registration or connection creates a record. Example: `"tcn_01KEZF7C007Y42FMVNHV3P27QN"`. 

### TaxConnectionUpdatedEvent.data.previous_attributes.tax_connection_id variant 2

anyOf variant 2.

- Value shape: null. Flint tax connection ID. Present once the first registration or connection creates a record. 

### TaxConnectionUpdatedEvent.data.previous_attributes.updated_at

### TaxConnectionUpdatedEvent.data.previous_attributes.updated_at variant 1

anyOf variant 1: When the connection record's public state last changed..

- Value shape: string. When the connection record's public state last changed. When the connection record's public state last changed. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### TaxConnectionUpdatedEvent.data.previous_attributes.updated_at variant 2

anyOf variant 2.

- Value shape: null. When the connection record's public state last changed. 

### TaxConnectionUpdatedEvent.data.previous_attributes.version

### TaxConnectionUpdatedEvent.data.previous_attributes.version variant 1

anyOf variant 1: Current resource version. Send as expected_version to reject a write based on an older version..

- Value shape: integer. Current resource version. Send as expected_version to reject a write based on an older version. Current resource version. Send as expected_version to reject a write based on an older version. Format: `uint64`. minimum: `1`. 

### TaxConnectionUpdatedEvent.data.previous_attributes.version variant 2

anyOf variant 2.

- Value shape: null. Current resource version. Send as expected_version to reject a write based on an older version. 

### TaxConnectionUpdatedEvent.request

Field definitions: [ApiKeyCreatedEvent.request](../models/ApiKeyCreatedEvent.md#apikeycreatedeventrequest).


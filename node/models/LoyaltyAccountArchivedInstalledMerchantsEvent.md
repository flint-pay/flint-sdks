[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## LoyaltyAccountArchivedInstalledMerchantsEvent

The `loyalty_account.archived` webhook payload for the `installed_merchants` event source.

Fields shared by partner webhook payloads.



| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `api_version` | Required | string | API version used to render this delivery attempt. The older of the event version and the endpoint version when the attempt runs, with default resolved to the merchant pin. Format: `date`. Example: `"2026-08-02"`. |
| `created_at` | Required | string | When Flint recorded the event. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `data` | Required | object | The resource snapshot recorded for this event and rendered at the delivery API version. `data`: [field definitions](../models/LoyaltyAccountArchivedInstalledMerchantsEvent.md#loyaltyaccountarchivedinstalledmerchantseventdata). |
| `event_source` | Required | string | The origin of the event. Selects the webhook envelope and the fields in source. Values: `"installed_merchants"`. |
| `event_type` | Required | string | The resource change or condition this event announces. Values: `"loyalty_account.archived"`. |
| `partner_app_id` | Required | string | ID of the partner app that owns the receiving endpoint. Example: `"papp_01KEZF7C00Y8VMXYZ1GNPP3WHV"`. |
| `payload_version` | Required | integer | 2 for every current event. 1 only for an event queued before 2026-10-16 and delivered afterwards, which keeps its previous data shape. Values: `1`, `2`. |
| `source` | Required | [WebhookEventSource](../models/WebhookEventSource.md#webhookeventsource) and object | The merchant and partner app install this event concerns, with environment details for installed-merchant events. The merchant and partner app install the event concerns. Environment fields are present for installed-merchant events. `source`: [field definitions](../models/BalanceTransactionCreatedInstalledMerchantsEvent.md#balancetransactioncreatedinstalledmerchantseventsource). |
| `test` | Required | boolean | true for a synthetic event sent from the test-events endpoint, false otherwise. |
| `webhook_event_id` | Required | string | Stable ID of the recorded webhook event, shared by its delivery attempts. Example: `"whev_01KEZF7C00362MS3HV970TRZGS"`. |

### LoyaltyAccountArchivedInstalledMerchantsEvent.data

The resource snapshot recorded for this event and rendered at the delivery API version.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `actor` | Optional | [ReturnActor](../models/ReturnActor.md#returnactor) | Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. |
| `object` | Required | object | The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. `object`: [field definitions](../models/LoyaltyAccountArchivedInstalledMerchantsEvent.md#loyaltyaccountarchivedinstalledmerchantseventdataobject). |
| `previous_attributes` | Optional | object | Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. `previous_attributes`: [field definitions](../models/LoyaltyAccountArchivedInstalledMerchantsEvent.md#loyaltyaccountarchivedinstalledmerchantseventdataprevious_attributes). |

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.object

The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields.

Field definitions: [shared fields](LoyaltyAccount.md#loyaltyaccount).

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.object.metadata

Field definitions: [CheckoutSession.metadata](../models/CheckoutSession.md#checkoutsessionmetadata).

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `archived_reason` | Optional | string or null | Why the account was archived. Null when the account is still open. Values: `"merchant"`, `"customer_request"`, `"customer_deleted"`, `null`. `archived_reason`: [declared alternatives](../models/LoyaltyAccountArchivedInstalledMerchantsEvent.md#loyaltyaccountarchivedinstalledmerchantseventdataprevious_attributesarchived_reason). |
| `available_points` | Optional | integer or null | Spendable points. Subtract reserved_points from points_balance and use zero if the result is negative. `available_points`: [declared alternatives](../models/LoyaltyAccountArchivedInstalledMerchantsEvent.md#loyaltyaccountarchivedinstalledmerchantseventdataprevious_attributesavailable_points). |
| `created_at` | Optional | string or null | When the resource was created. `created_at`: [declared alternatives](../models/LoyaltyAccountArchivedInstalledMerchantsEvent.md#loyaltyaccountarchivedinstalledmerchantseventdataprevious_attributescreated_at). |
| `customer_id` | Optional | string or null | The Flint ID of the customer. `customer_id`: [declared alternatives](../models/LoyaltyAccountArchivedInstalledMerchantsEvent.md#loyaltyaccountarchivedinstalledmerchantseventdataprevious_attributescustomer_id). |
| `enrolled_at` | Optional | string or null | When this account joined the program. `enrolled_at`: [declared alternatives](../models/LoyaltyAccountArchivedInstalledMerchantsEvent.md#loyaltyaccountarchivedinstalledmerchantseventdataprevious_attributesenrolled_at). |
| `last_activity_at` | Optional | string or null | When the latest earn or redemption posted. Null when neither has posted. `last_activity_at`: [declared alternatives](../models/LoyaltyAccountArchivedInstalledMerchantsEvent.md#loyaltyaccountarchivedinstalledmerchantseventdataprevious_attributeslast_activity_at). |
| `lifetime_points` | Optional | integer or null | The sum of earns and earn reversals, or zero if the sum is negative. `lifetime_points`: [declared alternatives](../models/LoyaltyAccountArchivedInstalledMerchantsEvent.md#loyaltyaccountarchivedinstalledmerchantseventdataprevious_attributeslifetime_points). |
| `loyalty_account_id` | Optional | string or null | The Flint ID of the account. `loyalty_account_id`: [declared alternatives](../models/LoyaltyAccountArchivedInstalledMerchantsEvent.md#loyaltyaccountarchivedinstalledmerchantseventdataprevious_attributesloyalty_account_id). |
| `loyalty_program_id` | Optional | string or null | The Flint ID of the program. `loyalty_program_id`: [declared alternatives](../models/LoyaltyAccountArchivedInstalledMerchantsEvent.md#loyaltyaccountarchivedinstalledmerchantseventdataprevious_attributesloyalty_program_id). |
| `metadata` | Optional | [MetadataMap](../models/MetadataMap.md#metadatamap) or null | Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. `metadata`: [declared alternatives](../models/CheckoutSessionClosedInstalledMerchantsEvent.md#checkoutsessionclosedinstalledmerchantseventdataprevious_attributesmetadata). |
| `points_balance` | Optional | integer or null | The total points in the account, including reserved points. An earn reversal can leave a negative balance. `points_balance`: [declared alternatives](../models/LoyaltyAccountArchivedInstalledMerchantsEvent.md#loyaltyaccountarchivedinstalledmerchantseventdataprevious_attributespoints_balance). |
| `reserved_points` | Optional | integer or null | Points held for payment in progress. `reserved_points`: [declared alternatives](../models/LoyaltyAccountArchivedInstalledMerchantsEvent.md#loyaltyaccountarchivedinstalledmerchantseventdataprevious_attributesreserved_points). |
| `status` | Optional | string or null | The account's enrollment status. Values: `"active"`, `"inactive"`, `"archived"`. `status`: [declared alternatives](../models/LoyaltyAccountArchivedInstalledMerchantsEvent.md#loyaltyaccountarchivedinstalledmerchantseventdataprevious_attributesstatus). |
| `updated_at` | Optional | string or null | When the account last changed. `updated_at`: [declared alternatives](../models/LoyaltyAccountArchivedInstalledMerchantsEvent.md#loyaltyaccountarchivedinstalledmerchantseventdataprevious_attributesupdated_at). |
| `version` | Optional | integer or null | Persisted version of this resource's owned state. Expanded resources and external observations can change independently. `version`: [declared alternatives](../models/BuyerExpandedPaymentIntentSummaryPreviousAttributes.md#buyerexpandedpaymentintentsummarypreviousattributesversion). |

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.archived_reason

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.archived_reason variant 1

anyOf variant 1: Why the account was archived. Null when the account is still open..

- Value shape: string. Why the account was archived. Null when the account is still open. Values: `"merchant"`, `"customer_request"`, `"customer_deleted"`, `null`.

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.archived_reason variant 2

anyOf variant 2.

- Value shape: null. Why the account was archived. Null when the account is still open. 

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.available_points

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.available_points variant 1

anyOf variant 1: Spendable points. Subtract reserved_points from points_balance and use zero if the result is negative..

- Value shape: integer. Spendable points. Subtract reserved_points from points_balance and use zero if the result is negative. Spendable points. Subtract reserved_points from points_balance and use zero if the result is negative. Format: `int64`. minimum: `0`. 

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.available_points variant 2

anyOf variant 2.

- Value shape: null. Spendable points. Subtract reserved_points from points_balance and use zero if the result is negative. 

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.created_at

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.created_at variant 1

anyOf variant 1: When the resource was created..

- Value shape: string. When the resource was created. When the resource was created. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.created_at variant 2

anyOf variant 2.

- Value shape: null. When the resource was created. 

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.customer_id

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.customer_id variant 1

anyOf variant 1: The Flint ID of the customer..

- Value shape: string. The Flint ID of the customer. The Flint ID of the customer. pattern: `^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"cus_01KEZF7C006X9JK6NZNA2SM9XD"`. 

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.customer_id variant 2

anyOf variant 2.

- Value shape: null. The Flint ID of the customer. 

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.enrolled_at

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.enrolled_at variant 1

anyOf variant 1: When this account joined the program..

- Value shape: string. When this account joined the program. When this account joined the program. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.enrolled_at variant 2

anyOf variant 2.

- Value shape: null. When this account joined the program. 

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.last_activity_at

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.last_activity_at variant 1

anyOf variant 1: When the latest earn or redemption posted. Null when neither has posted..

- Value shape: string. When the latest earn or redemption posted. Null when neither has posted. When the latest earn or redemption posted. Null when neither has posted. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.last_activity_at variant 2

anyOf variant 2.

- Value shape: null. When the latest earn or redemption posted. Null when neither has posted. 

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.lifetime_points

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.lifetime_points variant 1

anyOf variant 1: The sum of earns and earn reversals, or zero if the sum is negative..

- Value shape: integer. The sum of earns and earn reversals, or zero if the sum is negative. The sum of earns and earn reversals, or zero if the sum is negative. Format: `int64`. minimum: `0`. 

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.lifetime_points variant 2

anyOf variant 2.

- Value shape: null. The sum of earns and earn reversals, or zero if the sum is negative. 

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.loyalty_account_id

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.loyalty_account_id variant 1

anyOf variant 1: The Flint ID of the account..

- Value shape: string. The Flint ID of the account. The Flint ID of the account. pattern: `^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lya_01KEZF7C00RBTT7GJAWBT2GDH2"`. 

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.loyalty_account_id variant 2

anyOf variant 2.

- Value shape: null. The Flint ID of the account. 

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.loyalty_program_id

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.loyalty_program_id variant 1

anyOf variant 1: The Flint ID of the program..

- Value shape: string. The Flint ID of the program. The Flint ID of the program. pattern: `^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$`. Example: `"lyp_01KEZF7C0083JRQXG1X4BTTXX3"`. 

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.loyalty_program_id variant 2

anyOf variant 2.

- Value shape: null. The Flint ID of the program. 

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.metadata

Declared alternatives: [CheckoutSessionClosedInstalledMerchantsEvent.data.previous_attributes.metadata](../models/CheckoutSessionClosedInstalledMerchantsEvent.md#checkoutsessionclosedinstalledmerchantseventdataprevious_attributesmetadata).

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.points_balance

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.points_balance variant 1

anyOf variant 1: The total points in the account, including reserved points. An earn reversal can leave a negative balance..

- Value shape: integer. The total points in the account, including reserved points. An earn reversal can leave a negative balance. The total points in the account, including reserved points. An earn reversal can leave a negative balance. Format: `int64`. 

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.points_balance variant 2

anyOf variant 2.

- Value shape: null. The total points in the account, including reserved points. An earn reversal can leave a negative balance. 

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.reserved_points

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.reserved_points variant 1

anyOf variant 1: Points held for payment in progress..

- Value shape: integer. Points held for payment in progress. Points held for payment in progress. Format: `int64`. minimum: `0`. 

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.reserved_points variant 2

anyOf variant 2.

- Value shape: null. Points held for payment in progress. 

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.status

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.status variant 1

anyOf variant 1: The account's enrollment status..

- Value shape: string. The account's enrollment status. Values: `"active"`, `"inactive"`, `"archived"`.

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.status variant 2

anyOf variant 2.

- Value shape: null. The account's enrollment status. 

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.updated_at

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.updated_at variant 1

anyOf variant 1: When the account last changed..

- Value shape: string. When the account last changed. When the account last changed. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. 

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.updated_at variant 2

anyOf variant 2.

- Value shape: null. When the account last changed. 

### LoyaltyAccountArchivedInstalledMerchantsEvent.data.previous_attributes.version

Declared alternatives: [BuyerExpandedPaymentIntentSummaryPreviousAttributes.version](../models/BuyerExpandedPaymentIntentSummaryPreviousAttributes.md#buyerexpandedpaymentintentsummarypreviousattributesversion).

### LoyaltyAccountArchivedInstalledMerchantsEvent.source

Field definitions: [BalanceTransactionCreatedInstalledMerchantsEvent.source](../models/BalanceTransactionCreatedInstalledMerchantsEvent.md#balancetransactioncreatedinstalledmerchantseventsource).


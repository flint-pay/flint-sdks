[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CustomerDeletionRequestCompletedEvent

The `customer_deletion_request.completed` webhook payload for the `merchant` event source.

Fields shared by merchant webhook payloads.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `api_version` | Required | string | API version used to render this delivery attempt. The older of the event version and the endpoint version when the attempt runs, with default resolved to the merchant pin. Format: `date`. |
| `created_at` | Required | string | When Flint recorded the event. Format: `date-time`. |
| `data` | Required | [CustomerDeletionRequestCompletedEventData](../models/CustomerDeletionRequestCompletedEventData.md#customerdeletionrequestcompletedeventdata) | The resource snapshot recorded for this event and rendered at the delivery API version. `data`: [field definitions](../models/CustomerDeletionRequestCompletedEvent.md#customerdeletionrequestcompletedeventdata-fields-1). |
| `event_source` | Required | string | The origin of the event. Selects the webhook envelope and the fields in source. Values: `"merchant"`. |
| `event_type` | Required | string | The resource change or condition this event announces. Values: `"customer_deletion_request.completed"`. |
| `merchant_id` | Required | string | ID of the merchant this resource belongs to. |
| `mode` | Required | string | Environment used for this resource or request. Values: `"test"`, `"live"`. |
| `payload_version` | Required | integer | 2 for every current event. 1 only for an event queued before 2026-10-16 and delivered afterwards, which keeps its previous data shape. Values: `1`, `2`. |
| `request` | Required | [CustomerDeletionRequestCompletedEventRequest](../models/CustomerDeletionRequestCompletedEventRequest.md#customerdeletionrequestcompletedeventrequest) or null | The originating request. `null` when the event has no originating request ID. |
| `sandbox_id` | Optional | string | Public sandbox ID for this event. Present exactly when mode is test; omitted in live mode. |
| `test` | Required | boolean | true for a synthetic event sent from the test-events endpoint, false otherwise. |
| `webhook_event_id` | Required | string | Stable ID of the recorded webhook event, shared by its delivery attempts. |

### CustomerDeletionRequestCompletedEvent.data fields 1

The resource snapshot recorded for this event and rendered at the delivery API version.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `actor` | Optional | [ReturnActor](../models/ReturnActor.md#returnactor) | Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. `actor`: [field definitions](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor). |
| `object` | Required | object | The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. `object`: [field definitions](../models/CustomerDeletionRequestCompletedEvent.md#customerdeletionrequestcompletedeventdata-fields-1object). |
| `previous_attributes` | Optional | object | Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. `previous_attributes`: [field definitions](../models/CustomerDeletionRequestCompletedEvent.md#customerdeletionrequestcompletedeventdata-fields-1previous_attributes). |

### CustomerDeletionRequestCompletedEvent.data fields 1.actor

Field definitions: [ApiKeyCreatedEvent.data fields 1.actor](../models/ApiKeyCreatedEvent.md#apikeycreatedeventdata-fields-1actor).

### CustomerDeletionRequestCompletedEvent.data fields 1.object

The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `blocking_resource_count` | Optional | integer | Total resources currently blocking deletion, including resources beyond the blocking_resources cap. Included when reading a pending_review or failed request, with zero when there are no blockers. Format: `int64`. minimum: `0`. |
| `blocking_resources` | Optional | Array of [ErrorResourceReference](../models/ErrorResourceReference.md#errorresourcereference) | Current non-canceled subscriptions and active or pending payment methods, ordered by resource_type then resource_id and capped at 25 of each type. Included when reading a pending_review or failed request, with an empty array when there are no blockers. List the customer's subscriptions and payment methods to find the remaining resources when blocking_resource_count exceeds this array's length. Approval rechecks the blockers. Saved cascade options can clear matching resources before erasure. `blocking_resources[]`: [field definitions](../models/CustomerDeletionRequestResponse.md#customerdeletionrequestresponsedatablocking_resources). |
| `canceled_subscription_ids` | Required | Array of string | Subscription IDs whose immediate cancellation completed for this request, sorted by ID. Empty when none have completed. Read the request again while processing to see progress. |
| `customer_deletion_request_id` | Required | string | Stable ID of the tracked deletion request. Use it to retrieve the review and erasure status. |
| `customer_id` | Required | string | ID of the customer the request would erase. |
| `decided_at` | Required | string or null | Time of the most recent approve or reject decision. `null` when the request is pending_review or when a pre-existing decision time cannot be determined. Approval sets this before asynchronous erasure finishes; retry approval sets it again. Format: `date-time`. |
| `decision_reason` | Required | string or null | Merchant's plain-text explanation for rejecting the request, visible to the buyer. `null` when no reason was provided or the customer's personal data has since been erased. |
| `failure_code` | Optional | string | Machine-readable reason the deletion failed. Present only when status is failed. A failure without a more specific reason uses processing_failed. Values: [5 declared values](#customerdeletionrequestcompletedeventdata-fields-1object-failure_code-values). |
| `failure_message` | Optional | string | Flint's explanation and recovery instructions for failure_code. Present only when status is failed. |
| `removed_payment_method_ids` | Required | Array of string | Payment method IDs whose archival completed for this request, sorted by ID. Empty when none have completed. Read the request again while processing to see progress. |
| `requested_at` | Required | string | RFC3339 timestamp. Format: `date-time`. |
| `requested_by` | Required | string or null | Who opened the request. Import removal opens a request with requested_by set to import. `null` when the source of a pre-existing request cannot be determined. Values: `"buyer"`, `"merchant"`, `"import"`, `null`. |
| `resolved_at` | Optional | string | Unlike decided_at, which records the merchant's decision, this is the time of the most recent resolved outcome: rejected, completed, or failed. Absent while pending_review or processing. Cleared when a failed request is approved again. Format: `date-time`. |
| `response_due_at` | Required | string | Requested time plus one calendar month in UTC, clamped to the last day of that month. This is the deadline for responding to the buyer's request. Format: `date-time`. |
| `retention_policy` | Required | string | What deletion keeps. `retain_required_commerce_records`: orders, invoices, credit notes, payments, and refunds stay for accounting, tax, and disputes, without the customer's email address or phone number. Issued invoices and credit notes keep the buyer name, billing address, and tax ID they were issued with, because tax law requires them. Orders keep the delivery recipient's name and address. Contact copies created while deletion is finishing are erased within minutes, with another check about 24 hours later. Values: `"retain_required_commerce_records"`. |
| `status` | Required | string | Where the request is in review and erasure. Values: `"pending_review"`, `"processing"`, `"completed"`, `"rejected"`, `"failed"`. |
| `supported_actions` | Required | Array of string | Lifecycle actions Flint accepts now, independent of the caller's permissions. Contains resolve while awaiting review, during processing, and when retrying a failed deletion. Empty for completed and rejected requests. Repeating the original decision still succeeds; an opposite decision is refused with field_locked at decision. Items values: `"resolve"`. |

#### CustomerDeletionRequestCompletedEvent.data fields 1.object failure_code values

- `"blocking_resources_added"`
- `"payment_method_removal_failed"`
- `"payment_provider_deletion_failed"`
- `"processing_failed"`
- `"subscription_cancellation_failed"`

### CustomerDeletionRequestCompletedEvent.data fields 1.object.blocking_resources[]

Field definitions: [CustomerDeletionRequestResponse.data.blocking_resources[]](../models/CustomerDeletionRequestResponse.md#customerdeletionrequestresponsedatablocking_resources).

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes

Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `blocking_resource_count` | Optional | integer or null | Total resources currently blocking deletion, including resources beyond the blocking_resources cap. Included when reading a pending_review or failed request, with zero when there are no blockers. `blocking_resource_count`: [declared alternatives](../models/CustomerDeletionRequestCompletedEvent.md#customerdeletionrequestcompletedeventdata-fields-1previous_attributesblocking_resource_count). |
| `blocking_resources` | Optional | Array of [ErrorResourceReferencePreviousAttributes](../models/ErrorResourceReferencePreviousAttributes.md#errorresourcereferencepreviousattributes) or null | Current non-canceled subscriptions and active or pending payment methods, ordered by resource_type then resource_id and capped at 25 of each type. Included when reading a pending_review or failed request, with an empty array when there are no blockers. List the customer's subscriptions and payment methods to find the remaining resources when blocking_resource_count exceeds this array's length. Approval rechecks the blockers. Saved cascade options can clear matching resources before erasure. `blocking_resources`: [declared alternatives](../models/CustomerDeletionRequestCompletedEvent.md#customerdeletionrequestcompletedeventdata-fields-1previous_attributesblocking_resources). |
| `canceled_subscription_ids` | Optional | Array of string or null | Subscription IDs whose immediate cancellation completed for this request, sorted by ID. Empty when none have completed. Read the request again while processing to see progress. `canceled_subscription_ids`: [declared alternatives](../models/CustomerDeletionRequestCompletedEvent.md#customerdeletionrequestcompletedeventdata-fields-1previous_attributescanceled_subscription_ids). |
| `customer_deletion_request_id` | Optional | string or null | Stable ID of the tracked deletion request. Use it to retrieve the review and erasure status. `customer_deletion_request_id`: [declared alternatives](../models/CustomerDeletionRequestCompletedEvent.md#customerdeletionrequestcompletedeventdata-fields-1previous_attributescustomer_deletion_request_id). |
| `customer_id` | Optional | string or null | ID of the customer the request would erase. `customer_id`: [declared alternatives](../models/CustomerDeletionRequestCompletedEvent.md#customerdeletionrequestcompletedeventdata-fields-1previous_attributescustomer_id). |
| `decided_at` | Optional | string or null | Time of the most recent approve or reject decision. `null` when the request is pending_review or when a pre-existing decision time cannot be determined. Approval sets this before asynchronous erasure finishes; retry approval sets it again. `decided_at`: [declared alternatives](../models/CustomerDeletionRequestCompletedEvent.md#customerdeletionrequestcompletedeventdata-fields-1previous_attributesdecided_at). |
| `decision_reason` | Optional | string or null | Merchant's plain-text explanation for rejecting the request, visible to the buyer. `null` when no reason was provided or the customer's personal data has since been erased. `decision_reason`: [declared alternatives](../models/CustomerDeletionRequestCompletedEvent.md#customerdeletionrequestcompletedeventdata-fields-1previous_attributesdecision_reason). |
| `failure_code` | Optional | string or null | Machine-readable reason the deletion failed. Present only when status is failed. A failure without a more specific reason uses processing_failed. Values: [5 declared values](#customerdeletionrequestcompletedeventdata-fields-1previous_attributes-failure_code-values). `failure_code`: [declared alternatives](../models/CustomerDeletionRequestCompletedEvent.md#customerdeletionrequestcompletedeventdata-fields-1previous_attributesfailure_code). |
| `failure_message` | Optional | string or null | Flint's explanation and recovery instructions for failure_code. Present only when status is failed. `failure_message`: [declared alternatives](../models/CustomerDeletionRequestCompletedEvent.md#customerdeletionrequestcompletedeventdata-fields-1previous_attributesfailure_message). |
| `removed_payment_method_ids` | Optional | Array of string or null | Payment method IDs whose archival completed for this request, sorted by ID. Empty when none have completed. Read the request again while processing to see progress. `removed_payment_method_ids`: [declared alternatives](../models/CustomerDeletionRequestCompletedEvent.md#customerdeletionrequestcompletedeventdata-fields-1previous_attributesremoved_payment_method_ids). |
| `requested_at` | Optional | string or null | RFC3339 timestamp. `requested_at`: [declared alternatives](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at). |
| `requested_by` | Optional | string or null | Who opened the request. Import removal opens a request with requested_by set to import. `null` when the source of a pre-existing request cannot be determined. Values: `"buyer"`, `"merchant"`, `"import"`, `null`. `requested_by`: [declared alternatives](../models/CustomerDeletionRequestCompletedEvent.md#customerdeletionrequestcompletedeventdata-fields-1previous_attributesrequested_by). |
| `resolved_at` | Optional | string or null | Unlike decided_at, which records the merchant's decision, this is the time of the most recent resolved outcome: rejected, completed, or failed. Absent while pending_review or processing. Cleared when a failed request is approved again. `resolved_at`: [declared alternatives](../models/CustomerDeletionRequestCompletedEvent.md#customerdeletionrequestcompletedeventdata-fields-1previous_attributesresolved_at). |
| `response_due_at` | Optional | string or null | Requested time plus one calendar month in UTC, clamped to the last day of that month. This is the deadline for responding to the buyer's request. `response_due_at`: [declared alternatives](../models/CustomerDeletionRequestCompletedEvent.md#customerdeletionrequestcompletedeventdata-fields-1previous_attributesresponse_due_at). |
| `retention_policy` | Optional | string or null | What deletion keeps. `retain_required_commerce_records`: orders, invoices, credit notes, payments, and refunds stay for accounting, tax, and disputes, without the customer's email address or phone number. Issued invoices and credit notes keep the buyer name, billing address, and tax ID they were issued with, because tax law requires them. Orders keep the delivery recipient's name and address. Contact copies created while deletion is finishing are erased within minutes, with another check about 24 hours later. Values: `"retain_required_commerce_records"`. `retention_policy`: [declared alternatives](../models/CustomerDeletionRequestCompletedEvent.md#customerdeletionrequestcompletedeventdata-fields-1previous_attributesretention_policy). |
| `status` | Optional | string or null | Where the request is in review and erasure. Values: `"pending_review"`, `"processing"`, `"completed"`, `"rejected"`, `"failed"`. `status`: [declared alternatives](../models/CustomerDeletionRequestCompletedEvent.md#customerdeletionrequestcompletedeventdata-fields-1previous_attributesstatus). |
| `supported_actions` | Optional | Array of string or null | Lifecycle actions Flint accepts now, independent of the caller's permissions. Contains resolve while awaiting review, during processing, and when retrying a failed deletion. Empty for completed and rejected requests. Repeating the original decision still succeeds; an opposite decision is refused with field_locked at decision. Items values: `"resolve"`. `supported_actions`: [declared alternatives](../models/CustomerDeletionRequestCompletedEvent.md#customerdeletionrequestcompletedeventdata-fields-1previous_attributessupported_actions). |

#### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes failure_code values

- `"blocking_resources_added"`
- `"payment_method_removal_failed"`
- `"payment_provider_deletion_failed"`
- `"processing_failed"`
- `"subscription_cancellation_failed"`

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.blocking_resource_count

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.blocking_resource_count variant 1

anyOf variant 1: Total resources currently blocking deletion, including resources beyond the blocking_resources cap. Included when reading a pending_review or failed request, with zero when there are no blockers..

- Value shape: integer. Total resources currently blocking deletion, including resources beyond the blocking_resources cap. Included when reading a pending_review or failed request, with zero when there are no blockers. Total resources currently blocking deletion, including resources beyond the blocking_resources cap. Included when reading a pending_review or failed request, with zero when there are no blockers. Format: `int64`. minimum: `0`. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.blocking_resource_count variant 2

anyOf variant 2.

- Value shape: null. Total resources currently blocking deletion, including resources beyond the blocking_resources cap. Included when reading a pending_review or failed request, with zero when there are no blockers. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.blocking_resources

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.blocking_resources variant 1

anyOf variant 1: Current non-canceled subscriptions and active or pending payment methods, ordered by resource_type then resource_id and capped at 25 of each type. Included when reading a pending_review or failed request, with an empty array when there are no blockers. List the customer's subscriptions and payment methods to find the remaining resources when blocking_resource_count exceeds this array's length. Approval rechecks the blockers. Saved cascade options can clear matching resources before erasure..

- Value shape: Array of [ErrorResourceReferencePreviousAttributes](../models/ErrorResourceReferencePreviousAttributes.md#errorresourcereferencepreviousattributes). Current non-canceled subscriptions and active or pending payment methods, ordered by resource_type then resource_id and capped at 25 of each type. Included when reading a pending_review or failed request, with an empty array when there are no blockers. List the customer's subscriptions and payment methods to find the remaining resources when blocking_resource_count exceeds this array's length. Approval rechecks the blockers. Saved cascade options can clear matching resources before erasure. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.blocking_resources variant 2

anyOf variant 2.

- Value shape: null. Current non-canceled subscriptions and active or pending payment methods, ordered by resource_type then resource_id and capped at 25 of each type. Included when reading a pending_review or failed request, with an empty array when there are no blockers. List the customer's subscriptions and payment methods to find the remaining resources when blocking_resource_count exceeds this array's length. Approval rechecks the blockers. Saved cascade options can clear matching resources before erasure. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.blocking_resources variant 1.[] fields 1

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `resource_id` | Optional | string or null | Public Flint ID of the referenced resource. `resource_id`: [declared alternatives](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_by-variant-1resource_id). |
| `resource_type` | Optional | string or null | Stable public resource name for the referenced resource: a ResourceType value, or resource when the resource has no public type. `resource_type`: [declared alternatives](../models/CustomerDeletionRequestCompletedEvent.md#customerdeletionrequestcompletedeventdata-fields-1previous_attributesblocking_resources-variant-1-fields-1resource_type). |
| `status` | Optional | string or null | Current public status of the referenced resource when available. `status`: [declared alternatives](../models/CustomerDeletionRequestCompletedEvent.md#customerdeletionrequestcompletedeventdata-fields-1previous_attributesblocking_resources-variant-1-fields-1status). |

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.blocking_resources variant 1.[] fields 1.resource_id

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.created_by variant 1.resource_id](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_by-variant-1resource_id).

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.blocking_resources variant 1.[] fields 1.resource_type

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.blocking_resources variant 1.[] fields 1.resource_type variant 1

anyOf variant 1: Stable public resource name for the referenced resource: a ResourceType value, or resource when the resource has no public type..

- Value shape: string. Stable public resource name for the referenced resource: a ResourceType value, or resource when the resource has no public type. Stable public resource name for the referenced resource: a ResourceType value, or resource when the resource has no public type. Example: `"order"`. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.blocking_resources variant 1.[] fields 1.resource_type variant 2

anyOf variant 2.

- Value shape: null. Stable public resource name for the referenced resource: a ResourceType value, or resource when the resource has no public type. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.blocking_resources variant 1.[] fields 1.status

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.blocking_resources variant 1.[] fields 1.status variant 1

anyOf variant 1: Current public status of the referenced resource when available..

- Value shape: string. Current public status of the referenced resource when available. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.blocking_resources variant 1.[] fields 1.status variant 2

anyOf variant 2.

- Value shape: null. Current public status of the referenced resource when available. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.canceled_subscription_ids

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.canceled_subscription_ids variant 1

anyOf variant 1: Subscription IDs whose immediate cancellation completed for this request, sorted by ID. Empty when none have completed. Read the request again while processing to see progress..

- Value shape: Array of string. Subscription IDs whose immediate cancellation completed for this request, sorted by ID. Empty when none have completed. Read the request again while processing to see progress. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.canceled_subscription_ids variant 2

anyOf variant 2.

- Value shape: null. Subscription IDs whose immediate cancellation completed for this request, sorted by ID. Empty when none have completed. Read the request again while processing to see progress. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.customer_deletion_request_id

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.customer_deletion_request_id variant 1

anyOf variant 1: Stable ID of the tracked deletion request. Use it to retrieve the review and erasure status..

- Value shape: string. Stable ID of the tracked deletion request. Use it to retrieve the review and erasure status. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.customer_deletion_request_id variant 2

anyOf variant 2.

- Value shape: null. Stable ID of the tracked deletion request. Use it to retrieve the review and erasure status. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.customer_id

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.customer_id variant 1

anyOf variant 1: ID of the customer the request would erase..

- Value shape: string. ID of the customer the request would erase. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.customer_id variant 2

anyOf variant 2.

- Value shape: null. ID of the customer the request would erase. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.decided_at

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.decided_at variant 1

anyOf variant 1: Time of the most recent approve or reject decision. `null` when the request is pending_review or when a pre-existing decision time cannot be determined. Approval sets this before asynchronous erasure finishes; retry approval sets it again..

- Value shape: string. Time of the most recent approve or reject decision. `null` when the request is pending_review or when a pre-existing decision time cannot be determined. Approval sets this before asynchronous erasure finishes; retry approval sets it again. Time of the most recent approve or reject decision. `null` when the request is pending_review or when a pre-existing decision time cannot be determined. Approval sets this before asynchronous erasure finishes; retry approval sets it again. Format: `date-time`. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.decided_at variant 2

anyOf variant 2.

- Value shape: null. Time of the most recent approve or reject decision. `null` when the request is pending_review or when a pre-existing decision time cannot be determined. Approval sets this before asynchronous erasure finishes; retry approval sets it again. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.decision_reason

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.decision_reason variant 1

anyOf variant 1: Merchant's plain-text explanation for rejecting the request, visible to the buyer. `null` when no reason was provided or the customer's personal data has since been erased..

- Value shape: string. Merchant's plain-text explanation for rejecting the request, visible to the buyer. `null` when no reason was provided or the customer's personal data has since been erased. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.decision_reason variant 2

anyOf variant 2.

- Value shape: null. Merchant's plain-text explanation for rejecting the request, visible to the buyer. `null` when no reason was provided or the customer's personal data has since been erased. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.failure_code

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.failure_code variant 1

anyOf variant 1: Machine-readable reason the deletion failed. Present only when status is failed. A failure without a more specific reason uses processing_failed..

- Value shape: string. Machine-readable reason the deletion failed. Present only when status is failed. A failure without a more specific reason uses processing_failed. Values: `"blocking_resources_added"`, `"payment_method_removal_failed"`, `"payment_provider_deletion_failed"`, `"processing_failed"`, `"subscription_cancellation_failed"`.

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.failure_code variant 2

anyOf variant 2.

- Value shape: null. Machine-readable reason the deletion failed. Present only when status is failed. A failure without a more specific reason uses processing_failed. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.failure_message

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.failure_message variant 1

anyOf variant 1: Flint's explanation and recovery instructions for failure_code. Present only when status is failed..

- Value shape: string. Flint's explanation and recovery instructions for failure_code. Present only when status is failed. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.failure_message variant 2

anyOf variant 2.

- Value shape: null. Flint's explanation and recovery instructions for failure_code. Present only when status is failed. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.removed_payment_method_ids

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.removed_payment_method_ids variant 1

anyOf variant 1: Payment method IDs whose archival completed for this request, sorted by ID. Empty when none have completed. Read the request again while processing to see progress..

- Value shape: Array of string. Payment method IDs whose archival completed for this request, sorted by ID. Empty when none have completed. Read the request again while processing to see progress. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.removed_payment_method_ids variant 2

anyOf variant 2.

- Value shape: null. Payment method IDs whose archival completed for this request, sorted by ID. Empty when none have completed. Read the request again while processing to see progress. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.requested_at

Declared alternatives: [ApiKeyRevokedEvent.data fields 1.previous_attributes.created_at](../models/ApiKeyRevokedEvent.md#apikeyrevokedeventdata-fields-1previous_attributescreated_at).

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.requested_by

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.requested_by variant 1

anyOf variant 1: Who opened the request. Import removal opens a request with requested_by set to import. `null` when the source of a pre-existing request cannot be determined..

- Value shape: string. Who opened the request. Import removal opens a request with requested_by set to import. `null` when the source of a pre-existing request cannot be determined. Values: `"buyer"`, `"merchant"`, `"import"`, `null`.

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.requested_by variant 2

anyOf variant 2.

- Value shape: null. Who opened the request. Import removal opens a request with requested_by set to import. `null` when the source of a pre-existing request cannot be determined. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.resolved_at

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.resolved_at variant 1

anyOf variant 1: Unlike decided_at, which records the merchant's decision, this is the time of the most recent resolved outcome: rejected, completed, or failed. Absent while pending_review or processing. Cleared when a failed request is approved again..

- Value shape: string. Unlike decided_at, which records the merchant's decision, this is the time of the most recent resolved outcome: rejected, completed, or failed. Absent while pending_review or processing. Cleared when a failed request is approved again. Unlike decided_at, which records the merchant's decision, this is the time of the most recent resolved outcome: rejected, completed, or failed. Absent while pending_review or processing. Cleared when a failed request is approved again. Format: `date-time`. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.resolved_at variant 2

anyOf variant 2.

- Value shape: null. Unlike decided_at, which records the merchant's decision, this is the time of the most recent resolved outcome: rejected, completed, or failed. Absent while pending_review or processing. Cleared when a failed request is approved again. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.response_due_at

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.response_due_at variant 1

anyOf variant 1: Requested time plus one calendar month in UTC, clamped to the last day of that month. This is the deadline for responding to the buyer's request..

- Value shape: string. Requested time plus one calendar month in UTC, clamped to the last day of that month. This is the deadline for responding to the buyer's request. Requested time plus one calendar month in UTC, clamped to the last day of that month. This is the deadline for responding to the buyer's request. Format: `date-time`. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.response_due_at variant 2

anyOf variant 2.

- Value shape: null. Requested time plus one calendar month in UTC, clamped to the last day of that month. This is the deadline for responding to the buyer's request. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.retention_policy

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.retention_policy variant 1

anyOf variant 1: What deletion keeps. `retain_required_commerce_records`: orders, invoices, credit notes, payments, and refunds stay for accounting, tax, and disputes, without the customer's email address or phone number. Issued invoices and credit notes keep the buyer name, billing address, and tax ID they were issued with, because tax law requires them. Orders keep the delivery recipient's name and address. Contact copies created while deletion is finishing are erased within minutes, with another check about 24 hours later..

- Value shape: string. What deletion keeps. `retain_required_commerce_records`: orders, invoices, credit notes, payments, and refunds stay for accounting, tax, and disputes, without the customer's email address or phone number. Issued invoices and credit notes keep the buyer name, billing address, and tax ID they were issued with, because tax law requires them. Orders keep the delivery recipient's name and address. Contact copies created while deletion is finishing are erased within minutes, with another check about 24 hours later. Values: `"retain_required_commerce_records"`.

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.retention_policy variant 2

anyOf variant 2.

- Value shape: null. What deletion keeps. `retain_required_commerce_records`: orders, invoices, credit notes, payments, and refunds stay for accounting, tax, and disputes, without the customer's email address or phone number. Issued invoices and credit notes keep the buyer name, billing address, and tax ID they were issued with, because tax law requires them. Orders keep the delivery recipient's name and address. Contact copies created while deletion is finishing are erased within minutes, with another check about 24 hours later. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.status

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.status variant 1

anyOf variant 1: Where the request is in review and erasure..

- Value shape: string. Where the request is in review and erasure. Values: `"pending_review"`, `"processing"`, `"completed"`, `"rejected"`, `"failed"`.

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.status variant 2

anyOf variant 2.

- Value shape: null. Where the request is in review and erasure. 

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.supported_actions

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.supported_actions variant 1

anyOf variant 1: Lifecycle actions Flint accepts now, independent of the caller's permissions. Contains resolve while awaiting review, during processing, and when retrying a failed deletion. Empty for completed and rejected requests. Repeating the original decision still succeeds; an opposite decision is refused with field_locked at decision..

- Value shape: Array of string. Lifecycle actions Flint accepts now, independent of the caller's permissions. Contains resolve while awaiting review, during processing, and when retrying a failed deletion. Empty for completed and rejected requests. Repeating the original decision still succeeds; an opposite decision is refused with field_locked at decision. Items values: `"resolve"`.

### CustomerDeletionRequestCompletedEvent.data fields 1.previous_attributes.supported_actions variant 2

anyOf variant 2.

- Value shape: null. Lifecycle actions Flint accepts now, independent of the caller's permissions. Contains resolve while awaiting review, during processing, and when retrying a failed deletion. Empty for completed and rejected requests. Repeating the original decision still succeeds; an opposite decision is refused with field_locked at decision. 


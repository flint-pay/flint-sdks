[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## WebhookTestEventResponse

A response containing `WebhookTestEvent` data.

Response model.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `data` | Required | [WebhookTestEvent](../models/WebhookTestEvent.md#webhooktestevent) | Resource, collection, or operation result returned by this request. The synthetic event, and the endpoint delivery attempt when Flint made one. An HTTPS endpoint gets one delivery attempt. A listener stream endpoint gets the event on the webhook event stream for flint listen, which confirms the event was recorded, not that a running listener received it. `data`: [field definitions](../models/WebhookTestEventResponse.md#webhooktesteventresponsedata). |
| `meta` | Optional | [ResponseMeta](../models/ResponseMeta.md#responsemeta) | Additional information about this response. Metadata returned with a response: the `api_version`, `trace_id`, whether an idempotent request was replayed, and any warnings. `meta`: [field definitions](../models/DisputeResponse.md#disputeresponsemeta). |
| `request_id` | Required | string | Identifier of this API request, used to correlate logs and support requests. maxLength: `128`. pattern: `^req_[0-9A-HJKMNP-TV-Z]{26}$`. |

### WebhookTestEventResponse.data

Resource, collection, or operation result returned by this request. The synthetic event, and the endpoint delivery attempt when Flint made one. An HTTPS endpoint gets one delivery attempt. A listener stream endpoint gets the event on the webhook event stream for flint listen, which confirms the event was recorded, not that a running listener received it.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `attempt_number` | Optional | integer | Present only when Flint attempted delivery to the endpoint; a listener stream endpoint has no attempt. Sequence number of the attempt within the delivery. Format: `int32`. |
| `attempt_status` | Optional | string | Present only when Flint attempted delivery to the endpoint; a listener stream endpoint has no attempt. Outcome of the attempt. Values: `"pending"`, `"delivered"`, `"failed"`. |
| `completed_at` | Optional | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `delivery_status` | Optional | string | Present only when Flint attempted delivery to the endpoint; a listener stream endpoint has no attempt. Current state of the delivery. Values: `"pending"`, `"delivered"`, `"failed"`, `"suppressed"`. |
| `delivery_trigger` | Optional | string | Present only when Flint attempted delivery to the endpoint; a listener stream endpoint has no attempt. What caused Flint to make the delivery attempt. Values: `"automatic_delivery"`, `"automatic_retry"`, `"manual_resend"`, `"manual_delivery"`, `"test_event"`. |
| `duration_milliseconds` | Optional | integer | Duration of the delivery attempt in milliseconds. Format: `int64`. |
| `error_category` | Optional | string | The kind of failure. Present only when `attempt_status` is `failed`. Values: [11 declared values](#webhooktesteventresponsedata-error_category-values). |
| `error_summary` | Optional | string | A concise explanation of the failure. Present only when `attempt_status` is `failed`. |
| `reason_message` | Optional | string | The note recorded with the delivery attempt, when there is one. |
| `recommended_action` | Optional | string | The next step to resolve the failed delivery attempt. |
| `response_body_excerpt` | Optional | string | Receiver response body excerpt. Omitted unless the caller can read the event's resource. |
| `response_content_type` | Optional | string | Receiver response content type. Omitted unless the caller can read the event's resource. |
| `response_headers` | Optional | Map of string | Receiver response headers, keyed by lowercase header name. Repeated values are joined with ", ". Sensitive values read [REDACTED]. Absent when no response was received, after the 14-day response-detail retention, or unless the caller can read the event's resource. |
| `retryable` | Optional | boolean | Whether sending this delivery again without changing your endpoint is likely to succeed. |
| `started_at` | Optional | string | RFC3339 timestamp. Format: `date-time`. Example: `"2026-08-02T16:00:00Z"`. |
| `status_code` | Optional | integer | HTTP status returned by the receiver. Omitted when no HTTP response was received. Format: `int32`. |
| `webhook_delivery_attempt_id` | Optional | string | Present only when Flint attempted delivery to the endpoint; a listener stream endpoint has no attempt. ID of the attempt to send the event. Example: `"watt_01KEZF7C00RG6XMCAFJB8HH55R"`. |
| `webhook_delivery_id` | Optional | string | Present only when Flint attempted delivery to the endpoint; a listener stream endpoint has no attempt. ID of the endpoint delivery the attempt belongs to. Example: `"wdel_01KEZF7C001DWSNDCDZHCTBN0A"`. |
| `webhook_event_id` | Required | string | ID of the synthetic webhook event. Example: `"whev_01KEZF7C00362MS3HV970TRZGS"`. |

#### WebhookTestEventResponse.data error_category values

- `"webhook_timeout"`
- `"webhook_dns"`
- `"webhook_tls"`
- `"webhook_connection"`
- `"webhook_blocked_target"`
- `"webhook_request"`
- `"webhook_redirect"`
- `"webhook_http_4xx"`
- `"webhook_http_5xx"`
- `"webhook_payload_render"`
- `"webhook_delivery"`

### WebhookTestEventResponse.meta

Field definitions: [DisputeResponse.meta](../models/DisputeResponse.md#disputeresponsemeta).


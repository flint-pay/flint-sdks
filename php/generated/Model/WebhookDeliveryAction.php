<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $attempt_number Sequence number of this attempt within the delivery, including automatic and manual attempts.
 * @property-read 'pending'|'delivered'|'failed'|string $attempt_status Outcome of the individual attempt made by this action.
 * @property-read string|null $completed_at RFC3339 timestamp.
 * @property-read 'pending'|'delivered'|'failed'|'suppressed'|string $delivery_status Current state of the delivery after this action.
 * @property-read 'automatic_delivery'|'automatic_retry'|'manual_resend'|'manual_delivery'|'test_event'|string $delivery_trigger What caused Flint to make this delivery attempt.
 * @property-read int|null $duration_milliseconds Duration of this delivery attempt in milliseconds.
 * @property-read 'webhook_timeout'|'webhook_dns'|'webhook_tls'|'webhook_connection'|'webhook_blocked_target'|'webhook_request'|'webhook_redirect'|'webhook_http_4xx'|'webhook_http_5xx'|'webhook_payload_render'|'webhook_delivery'|string|null $error_category The kind of failure for this attempt. Present only when this attempt's `attempt_status` is `failed`.
 * @property-read string|null $error_summary A concise explanation of the failure for this attempt. Present only when this attempt's `attempt_status` is `failed`.
 * @property-read string|null $reason_message The note supplied when this action was requested.
 * @property-read string|null $recommended_action The next step to resolve the failed delivery attempt.
 * @property-read string|null $response_body_excerpt Receiver response body excerpt. Omitted unless the caller can read the event's resource.
 * @property-read string|null $response_content_type Receiver response content type. Omitted unless the caller can read the event's resource.
 * @property-read array<string, string>|null $response_headers Receiver response headers, keyed by lowercase header name. Repeated values are joined with ", ". Sensitive values read [REDACTED]. Absent when no response was received, after the 14-day response-detail retention, or unless the caller can read the event's resource.
 * @property-read bool|null $retryable Whether sending this delivery again without changing your endpoint is likely to succeed. While the delivery is pending, Flint retries automatically either way.
 * @property-read string|null $started_at RFC3339 timestamp.
 * @property-read int|null $status_code HTTP status returned by the receiver. Omitted when no HTTP response was received.
 * @property-read string $webhook_delivery_attempt_id ID of this individual attempt to send the event.
 * @property-read string $webhook_delivery_id ID of the endpoint delivery this attempt belongs to.
 * @property-read string $webhook_event_id ID of the event sent by this attempt.
 */
class WebhookDeliveryAction extends \Flint\FlintObject
{
    protected const FIELDS = ['attempt_number', 'attempt_status', 'completed_at', 'delivery_status', 'delivery_trigger', 'duration_milliseconds', 'error_category', 'error_summary', 'reason_message', 'recommended_action', 'response_body_excerpt', 'response_content_type', 'response_headers', 'retryable', 'started_at', 'status_code', 'webhook_delivery_attempt_id', 'webhook_delivery_id', 'webhook_event_id'];
    protected const TYPES = [
        'response_headers' => ['*' => null],
    ] + parent::TYPES;
}

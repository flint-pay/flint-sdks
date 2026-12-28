<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int|null $attempt_number Present only when Flint attempted delivery to the endpoint; a listener stream endpoint has no attempt. Sequence number of the attempt within the delivery.
 * @property-read 'pending'|'delivered'|'failed'|string|null $attempt_status Present only when Flint attempted delivery to the endpoint; a listener stream endpoint has no attempt. Outcome of the attempt.
 * @property-read string|null $completed_at RFC3339 timestamp.
 * @property-read 'pending'|'delivered'|'failed'|'suppressed'|string|null $delivery_status Present only when Flint attempted delivery to the endpoint; a listener stream endpoint has no attempt. Current state of the delivery.
 * @property-read 'automatic_delivery'|'automatic_retry'|'manual_resend'|'manual_delivery'|'test_event'|string|null $delivery_trigger Present only when Flint attempted delivery to the endpoint; a listener stream endpoint has no attempt. What caused Flint to make the delivery attempt.
 * @property-read int|null $duration_milliseconds Duration of the delivery attempt in milliseconds.
 * @property-read 'webhook_timeout'|'webhook_dns'|'webhook_tls'|'webhook_connection'|'webhook_blocked_target'|'webhook_request'|'webhook_redirect'|'webhook_http_4xx'|'webhook_http_5xx'|'webhook_payload_render'|'webhook_delivery'|string|null $error_category The kind of failure. Present only when `attempt_status` is `failed`.
 * @property-read string|null $error_summary A concise explanation of the failure. Present only when `attempt_status` is `failed`.
 * @property-read string|null $reason_message The note recorded with the delivery attempt, when there is one.
 * @property-read string|null $recommended_action The next step to resolve the failed delivery attempt.
 * @property-read string|null $response_body_excerpt Receiver response body excerpt. Omitted unless the caller can read the event's resource.
 * @property-read string|null $response_content_type Receiver response content type. Omitted unless the caller can read the event's resource.
 * @property-read array<string, string>|null $response_headers Receiver response headers, keyed by lowercase header name. Repeated values are joined with ", ". Sensitive values read [REDACTED]. Absent when no response was received, after the 14-day response-detail retention, or unless the caller can read the event's resource.
 * @property-read bool|null $retryable Whether sending this delivery again without changing your endpoint is likely to succeed.
 * @property-read string|null $started_at RFC3339 timestamp.
 * @property-read int|null $status_code HTTP status returned by the receiver. Omitted when no HTTP response was received.
 * @property-read string|null $webhook_delivery_attempt_id Present only when Flint attempted delivery to the endpoint; a listener stream endpoint has no attempt. ID of the attempt to send the event.
 * @property-read string|null $webhook_delivery_id Present only when Flint attempted delivery to the endpoint; a listener stream endpoint has no attempt. ID of the endpoint delivery the attempt belongs to.
 * @property-read string $webhook_event_id ID of the synthetic webhook event.
 */
class WebhookTestEvent extends \Flint\FlintObject
{
    protected const FIELDS = ['attempt_number', 'attempt_status', 'completed_at', 'delivery_status', 'delivery_trigger', 'duration_milliseconds', 'error_category', 'error_summary', 'reason_message', 'recommended_action', 'response_body_excerpt', 'response_content_type', 'response_headers', 'retryable', 'started_at', 'status_code', 'webhook_delivery_attempt_id', 'webhook_delivery_id', 'webhook_event_id'];
    protected const TYPES = [
        'response_headers' => ['*' => null],
    ] + parent::TYPES;
}

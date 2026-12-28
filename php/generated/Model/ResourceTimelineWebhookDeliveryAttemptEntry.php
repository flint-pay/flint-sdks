<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $api_request_log_id ID of the API request log associated with this attempt. Omitted when no request log is associated.
 * @property-read int $attempt_number Which attempt this is for the delivery, starting at 1.
 * @property-read \Flint\Model\ResourceReference|null $attributed_resource The activation this entry refers to. Present for license key activation entries.
 * @property-read string|null $completed_at RFC3339 timestamp.
 * @property-read 'automatic_delivery'|'automatic_retry'|'manual_resend'|'manual_delivery'|string $delivery_trigger What caused this attempt.
 * @property-read int|null $duration_milliseconds How long the attempt took, in milliseconds.
 * @property-read 'webhook_delivery_attempt'|string $entry_type Always `webhook_delivery_attempt` for this kind of entry.
 * @property-read 'webhook_timeout'|'webhook_dns'|'webhook_tls'|'webhook_connection'|'webhook_blocked_target'|'webhook_request'|'webhook_redirect'|'webhook_http_4xx'|'webhook_http_5xx'|'webhook_payload_render'|'webhook_delivery'|string|null $error_category The kind of failure for this attempt. Present only when this attempt's `status` is `failed`.
 * @property-read string|null $error_summary A concise explanation of the failure for this attempt. Present only when this attempt's `status` is `failed`.
 * @property-read string $occurred_at RFC3339 timestamp.
 * @property-read string|null $reason_message The note supplied when this action was requested.
 * @property-read string|null $recommended_action The next step to resolve this attempt's failure. Present only when this attempt's `status` is `failed`.
 * @property-read string|null $request_id Records created before server-minted request IDs keep their original ID.
 * @property-read string $resource_timeline_entry_id ID of this timeline entry.
 * @property-read bool|null $retryable Whether sending this delivery again without changing your endpoint is likely to succeed. Present only when this attempt's `status` is `failed`. While the delivery is pending, Flint retries automatically either way.
 * @property-read string|null $started_at RFC3339 timestamp.
 * @property-read 'pending'|'delivered'|'failed'|string $status Outcome of this individual delivery attempt.
 * @property-read int|null $status_code HTTP status code the endpoint returned.
 * @property-read string $webhook_delivery_attempt_id ID of the delivery attempt.
 * @property-read string $webhook_delivery_id ID of the delivery the attempt belongs to.
 * @property-read string $webhook_endpoint_id ID of the endpoint the delivery goes to.
 * @property-read string $webhook_event_id ID of the event being delivered.
 */
class ResourceTimelineWebhookDeliveryAttemptEntry extends \Flint\FlintObject
{
    protected const FIELDS = ['api_request_log_id', 'attempt_number', 'attributed_resource', 'completed_at', 'delivery_trigger', 'duration_milliseconds', 'entry_type', 'error_category', 'error_summary', 'occurred_at', 'reason_message', 'recommended_action', 'request_id', 'resource_timeline_entry_id', 'retryable', 'started_at', 'status', 'status_code', 'webhook_delivery_attempt_id', 'webhook_delivery_id', 'webhook_endpoint_id', 'webhook_event_id'];
    protected const TYPES = [
        'attributed_resource' => \Flint\Model\ResourceReference::class,
    ] + parent::TYPES;
}

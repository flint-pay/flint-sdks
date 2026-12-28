<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $automatic_attempt_count Attempts made by Flint's automatic schedule. Manual resends and the first attempt of a delivery you create don't count.
 * @property-read string $created_at When the delivery was created: when Flint prepared the event, or when you created it.
 * @property-read string|null $delivered_at RFC3339 timestamp.
 * @property-read 'webhook_timeout'|'webhook_dns'|'webhook_tls'|'webhook_connection'|'webhook_blocked_target'|'webhook_request'|'webhook_redirect'|'webhook_http_4xx'|'webhook_http_5xx'|'webhook_payload_render'|'webhook_delivery'|string|null $error_category The kind of failure on the most recent failed attempt. Absent before any attempt, and when delivered or suppressed.
 * @property-read string|null $error_summary A concise explanation of the failed attempt. Absent before any attempt, and when delivered or suppressed.
 * @property-read int|null $last_response_code HTTP status returned by the receiver on the latest recorded attempt. Omitted when no HTTP response was received.
 * @property-read int $max_attempts Maximum automatic attempts.
 * @property-read string|null $next_retry_at RFC3339 timestamp.
 * @property-read string|null $recommended_action The next step to resolve the failed delivery attempt.
 * @property-read bool|null $retryable Whether sending this delivery again without changing your endpoint is likely to succeed. While the delivery is pending, Flint retries automatically either way.
 * @property-read 'pending'|'delivered'|'failed'|'suppressed'|string $status Current state of this endpoint delivery and its automatic retry schedule.
 * @property-read 'endpoint_inactive'|'endpoint_deleted'|'authorization_revoked'|'scope_missing'|'event_not_allowed'|'partner_app_install_revoked'|'sandbox_reset'|string|null $suppression_reason Why this delivery was suppressed. Present exactly when status is suppressed. Suppressed deliveries have no failure explanation.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read string $webhook_delivery_id Unique identifier for this webhook delivery, prefixed `wdel_`.
 * @property-read string $webhook_endpoint_id ID of the receiving endpoint, retained even after the endpoint is deleted.
 * @property-read string $webhook_event_id ID of the event this delivery sends.
 */
class WebhookDelivery extends \Flint\FlintObject
{
    protected const FIELDS = ['automatic_attempt_count', 'created_at', 'delivered_at', 'error_category', 'error_summary', 'last_response_code', 'max_attempts', 'next_retry_at', 'recommended_action', 'retryable', 'status', 'suppression_reason', 'updated_at', 'webhook_delivery_id', 'webhook_endpoint_id', 'webhook_event_id'];
}

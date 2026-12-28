<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $api_request_log_id Stable identifier of this log entry.
 * @property-read \Flint\Model\ResourceReference $attributed_resource The resource this request log is attributed to. Always present: the timeline resource for a direct request, or its directly owned resource for an included request.
 * @property-read \Flint\Model\ResourceReference|null $caller Who made this request. An API key, workload token, or partner app token records that API key, workload identity, or partner app installation. A Dashboard write, CLI login, or onboarding session records the user. A buyer checkout request records the checkout session. A buyer account request records the customer session. A request made with invoice access records the invoice. Absent when Flint cannot attribute the request.
 * @property-read string|null $client_request_id The caller's X-Request-Id, matched exactly and case-sensitively. Absent when the caller sent none.
 * @property-read string|null $client_trace_id The trace ID from a valid W3C traceparent, for correlation with the caller's tracing. Flint starts its own trace. Absent when no valid traceparent was sent.
 * @property-read 'api_request'|string $entry_type Always `api_request` for this kind of entry.
 * @property-read string|null $error_code The response's top-level error `code`. Absent for successful requests.
 * @property-read string|null $error_summary A short explanation of why the request failed. Absent for successful requests.
 * @property-read 'authentication_error'|'authorization_error'|'validation_error'|'not_found_error'|'conflict_error'|'rate_limit_error'|'external_service_error'|'timeout_error'|'unavailable_error'|'internal_error'|'protocol_error'|string|null $error_type The error envelope's `type` for this response.
 * @property-read string $http_method HTTP method of the request.
 * @property-read int $latency_milliseconds Time Flint spent handling the request, in milliseconds.
 * @property-read string $occurred_at RFC3339 timestamp.
 * @property-read string $path Request path as sent, with real IDs, such as /v1/orders/ord_123.
 * @property-read string|null $recommended_action The next action to resolve the failure. Absent when no action applies.
 * @property-read string|null $reference_url Full URL of the Flint guide that explains this failure. Absent when no guide applies.
 * @property-read string $request_id Records created before server-minted request IDs keep their original ID.
 * @property-read string $resource_timeline_entry_id ID of this timeline entry.
 * @property-read 'same_request'|'after_refresh'|'none'|string|null $retry Whether sending this request again can succeed, and how. It depends only on code and details[0].reason; the errors reference lists the value for each.
 * @property-read string $route_pattern The matched route as a method and path template, such as `POST /v1/orders`.
 * @property-read int $status_code HTTP status Flint returned.
 */
class ResourceTimelineAPIRequestEntry extends \Flint\FlintObject
{
    protected const FIELDS = ['api_request_log_id', 'attributed_resource', 'caller', 'client_request_id', 'client_trace_id', 'entry_type', 'error_code', 'error_summary', 'error_type', 'http_method', 'latency_milliseconds', 'occurred_at', 'path', 'recommended_action', 'reference_url', 'request_id', 'resource_timeline_entry_id', 'retry', 'route_pattern', 'status_code'];
    protected const TYPES = [
        'attributed_resource' => \Flint\Model\ResourceReference::class,
        'caller' => \Flint\Model\ResourceReference::class,
    ] + parent::TYPES;
}

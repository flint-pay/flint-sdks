<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $checked_at RFC3339 timestamp.
 * @property-read string $delivery_rate_callback_id ID of the delivery rate callback that was called.
 * @property-read string $delivery_rate_callback_revision_id ID of the callback revision that was called.
 * @property-read string $delivery_rate_callback_signing_key_id ID of the HMAC signing key that signed this request, as sent in the Flint-Signing-Key-Ids header. Empty for a JWT-only callback, which has no shared secret.
 * @property-read 'authentication_or_http_error'|'blocked_target'|'connection_error'|'dns_error'|'invalid_response'|'request_error'|'timeout'|'tls_error'|string|null $failure_category Why the callback connection check failed and the action that can make the next check succeed. - `authentication_or_http_error`: Return a 2xx status after verifying the enabled signing methods. For a 401, check JWT verification with Flint's JWKS, issuer, delivery_rate_callback_id audience, expiration, and body_sha256 of the exact request bytes. For HMAC, check the shared secret and verify the raw body before parsing it. - `blocked_target`: Use a public HTTPS callback target allowed by Flint's outbound network policy. - `connection_error`: Restore network connectivity to the callback host, then test again. - `dns_error`: Fix the callback hostname or its DNS records, then test again. - `invalid_response`: Return a 2xx application/json response within maximum_response_bytes. For a test delivery, the body must also follow the callback response rules. Then test again. - `request_error`: Flint couldn't complete the request for another reason. Check the URL and your server logs, then test again. - `timeout`: Acknowledge the callback within its configured timeout, then test again. - `tls_error`: Fix the callback certificate and TLS configuration, then test again.
 * @property-read int|null $http_status_code HTTP status code the callback returned. Omitted when it returned none.
 * @property-read int $latency_milliseconds Time the callback took to answer, in milliseconds.
 * @property-read 'succeeded'|'failed'|string $status Whether the callback answered the request successfully.
 */
class DeliveryRateCallbackConnectionCheck extends \Flint\FlintObject
{
    protected const FIELDS = ['checked_at', 'delivery_rate_callback_id', 'delivery_rate_callback_revision_id', 'delivery_rate_callback_signing_key_id', 'failure_category', 'http_status_code', 'latency_milliseconds', 'status'];
}

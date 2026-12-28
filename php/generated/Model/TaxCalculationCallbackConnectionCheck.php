<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $checked_at When Flint sent the connection check.
 * @property-read 'authentication_or_http_error'|'blocked_target'|'connection_error'|'dns_error'|'invalid_response'|'request_error'|'timeout'|'tls_error'|string|null $failure_category Why the callback request failed and the action that can make the next one succeed. - `authentication_or_http_error`: Return a 2xx status after verifying the enabled signing methods. For a 401, check JWT verification with Flint's JWKS, issuer, tax_calculation_callback_id audience, expiration, and body_sha256 of the exact request bytes. For HMAC, check the shared secret and verify the raw body before parsing it. - `blocked_target`: Use a public HTTPS callback target allowed by Flint's outbound network policy. - `connection_error`: Restore network connectivity to the callback host, then test again. - `dns_error`: Fix the callback hostname or its DNS records, then test again. - `invalid_response`: Return a 2xx application/json response within maximum_response_bytes. For a test delivery, the body must also echo tax_calculation_evaluation_id with empty line_item_calculations and charge_calculations. Then test again. - `request_error`: Flint couldn't complete the request for another reason. Check the URL and your server logs, then test again. - `timeout`: Acknowledge the callback within its configured timeout, then test again. - `tls_error`: Fix the callback certificate and TLS configuration, then test again.
 * @property-read int|null $http_status_code HTTP status code your endpoint returned. Omitted when it returned no response.
 * @property-read string $key_id ID of the HMAC signing key that signed this request, as sent in the Flint-Signing-Key-Ids header. Empty for a JWT-only callback, which has no shared secret.
 * @property-read int $latency_milliseconds How long your endpoint took to answer, in milliseconds.
 * @property-read 'succeeded'|'failed'|string $status Whether your endpoint answered as the callback requires. - `succeeded`: Your endpoint answered as the request requires. - `failed`: The request failed. See `failure_category`.
 * @property-read string $tax_calculation_callback_id ID of the callback that was called, beginning with `tcb_`.
 * @property-read string $tax_calculation_callback_revision_id ID of the callback revision that was called, beginning with `tcbr_`.
 */
class TaxCalculationCallbackConnectionCheck extends \Flint\FlintObject
{
    protected const FIELDS = ['checked_at', 'failure_category', 'http_status_code', 'key_id', 'latency_milliseconds', 'status', 'tax_calculation_callback_id', 'tax_calculation_callback_revision_id'];
}

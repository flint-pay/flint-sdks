<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\FlintObject|null $body The captured request body to resend. A JSON object or array body is returned as redacted JSON. Any other body, or a body Flint truncated or could not parse, is returned as a string. Absent when there was no body or the route does not capture bodies. Requests under /v1/me never store bodies.
 * @property-read string $curl A curl command using the recorded served_api_version in Flint-Version when available. Complete captured bodies are inlined unless redacted or truncated. Replace credential and body placeholders before running it.
 * @property-read bool $has_redactions True when values in the captured request body or query were redacted. Ignores authorization headers and the response body. False does not guarantee completeness when body capture was omitted or expired.
 * @property-read array<string, string> $headers Headers for reproducing the request. Flint-Version uses the recorded served_api_version. On routes that accept an idempotency key, same_request preserves the original key or uses a placeholder for that key when unavailable; after_refresh and none use a placeholder for a new key.
 * @property-read string $http_method HTTP method to resend the request with.
 * @property-read string $path Request path to resend the request to.
 * @property-read list<\Flint\Model\APIRequestLogQueryParam> $query_params Query parameters to resend, with sensitive values replaced by placeholders.
 */
class APIRequestLogReproduction extends \Flint\FlintObject
{
    protected const FIELDS = ['body', 'curl', 'has_redactions', 'headers', 'http_method', 'path', 'query_params'];
    protected const TYPES = [
        'headers' => ['*' => null],
        'query_params' => [\Flint\Model\APIRequestLogQueryParam::class],
    ] + parent::TYPES;
}

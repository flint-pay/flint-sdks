<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int|null $maximum_request_bytes Largest request body Flint sends to your endpoint, in bytes, from 1 to 1048576. Defaults to 262144.
 * @property-read int|null $maximum_response_bytes Largest response body Flint accepts from your endpoint, in bytes, from 1 to 1048576. Defaults to 262144.
 * @property-read 'reject'|string|null $redirect_policy How Flint treats a redirect from your endpoint. Flint never follows redirects, so `reject` is the only value.
 * @property-read int|float|null $request_timeout_seconds How long Flint waits for each request to your endpoint, in seconds, from 0.1 to 10. Defaults to 3.
 * @property-read string $url HTTPS endpoint that receives signed callback requests.
 */
class TaxCalculationCallbackConfiguration extends \Flint\FlintObject
{
    protected const FIELDS = ['maximum_request_bytes', 'maximum_response_bytes', 'redirect_policy', 'request_timeout_seconds', 'url'];
}

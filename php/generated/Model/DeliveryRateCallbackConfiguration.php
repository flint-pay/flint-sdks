<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int|null $maximum_request_bytes Maximum callback request body size in bytes. Defaults to 262144; accepts 1 through 1048576.
 * @property-read int|null $maximum_response_bytes Maximum callback response body size in bytes. Defaults to 262144; accepts 1 through 1048576.
 * @property-read bool|null $preview_enabled Whether delivery previews call this callback. Previews call it only when this setting and `preview_enabled` on the delivery method are both `true`. Defaults to `false`.
 * @property-read 'reject'|string|null $redirect_policy What Flint does when the callback responds with an HTTP redirect. Defaults to `reject`.
 * @property-read int|float|null $request_timeout_seconds Maximum time to wait for the callback response, in seconds. Defaults to 2; accepts 0.1 through 10.
 * @property-read string $url HTTPS URL that Flint calls to get a delivery rate.
 */
class DeliveryRateCallbackConfiguration extends \Flint\FlintObject
{
    protected const FIELDS = ['maximum_request_bytes', 'maximum_response_bytes', 'preview_enabled', 'redirect_policy', 'request_timeout_seconds', 'url'];
}

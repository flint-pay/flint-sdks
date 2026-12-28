<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $refresh_token Single-use refresh token. Returned only on create and refresh; retry rotation with the same Idempotency-Key. Returned only to the credential that created it, and omitted when another credential replays the request.
 * @property-read string|null $secret Current server-held customer session secret. Returned only on create and refresh. Returned only to the credential that created it, and omitted when another credential replays the request.
 */
class CustomerSessionWithSecret extends \Flint\Model\CustomerSession
{
    protected const FIELDS = ['refresh_token', 'secret'];
}

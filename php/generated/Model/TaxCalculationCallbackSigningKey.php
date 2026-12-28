<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $key_id ID of the new HMAC signing key.
 * @property-read string|null $secret New HMAC shared secret. Returned only by this response. Returned only to the credential that created it, and omitted when another credential replays the request.
 * @property-read string $tax_calculation_callback_id ID of the callback whose secret was issued or rotated, beginning with `tcb_`.
 */
class TaxCalculationCallbackSigningKey extends \Flint\FlintObject
{
    protected const FIELDS = ['key_id', 'secret', 'tax_calculation_callback_id'];
}

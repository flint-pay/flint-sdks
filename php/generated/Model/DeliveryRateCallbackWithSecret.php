<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $delivery_rate_callback_signing_key_id ID of the HMAC signing key for secret, sent in the Flint-Signing-Key-Ids request header. Present exactly when secret is present.
 * @property-read string|null $secret One-time HMAC shared secret. Present on create when signing_methods includes hmac, on the PATCH that first adds hmac, and on rotate-secret; omitted on an idempotent replay after the secret retention period and on every other response. Flint never returns it again.
 */
class DeliveryRateCallbackWithSecret extends \Flint\Model\DeliveryRateCallback
{
    protected const FIELDS = ['delivery_rate_callback_signing_key_id', 'secret'];
}

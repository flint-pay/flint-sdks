<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'email'|'sms'|null|string|null $code_channel Lookup only: how recognition would send a code at this checkout, without considering caps. Null when the checkout cannot request a code or has nothing saved to open.
 * @property-read string $created_at When the buyer was first remembered on this device.
 * @property-read string $email Always masked to the first character and domain, such as m•••@gmail.com.
 * @property-read string $expires_at 90 days after the last confirmed code. Lookups and code requests do not renew it.
 * @property-read string $last_used_at When a code was last confirmed on the device or requested from it.
 * @property-read string $remembered_buyer_id ID of the remembered identity. Token replacement keeps this ID.
 * @property-read list<'revoke'|string> $supported_actions Contains revoke while the identity works; empty in a revoke response.
 */
class RememberedBuyer extends \Flint\FlintObject
{
    protected const FIELDS = ['code_channel', 'created_at', 'email', 'expires_at', 'last_used_at', 'remembered_buyer_id', 'supported_actions'];
}

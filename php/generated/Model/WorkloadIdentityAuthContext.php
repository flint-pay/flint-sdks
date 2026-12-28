<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'restricted' $access
 * @property-read 'workload_identity'|string $auth_type Credential type that selects this object's fields.
 * @property-read string $expires_at Time the credential expires; absent for keys without an expiry.
 * @property-read string $merchant_id Merchant the credential acts for.
 * @property-read 'test'|'live'|string $mode Whether the credential acts in test or live mode.
 * @property-read string $name Name of the key, CLI context, or workload identity.
 * @property-read string|null $sandbox_id Sandbox the credential is bound to, present only in test mode.
 * @property-read list<string> $scopes Current granted API scopes, resolved at request time for full and read_only keys.
 * @property-read string $workload_identity_id ID of the workload identity.
 */
class WorkloadIdentityAuthContext extends \Flint\FlintObject
{
    protected const FIELDS = ['access', 'auth_type', 'expires_at', 'merchant_id', 'mode', 'name', 'sandbox_id', 'scopes', 'workload_identity_id'];
}

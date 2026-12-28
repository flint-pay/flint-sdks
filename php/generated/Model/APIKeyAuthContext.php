<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'full'|'read_only'|'restricted'|string $access Access level; scoped tokens always have restricted access.
 * @property-read string $api_key_id ID of the API key.
 * @property-read 'api_key'|string $auth_type Credential type that selects this object's fields.
 * @property-read string|null $expires_at Time the credential expires; absent for keys without an expiry.
 * @property-read string $merchant_id Merchant the credential acts for.
 * @property-read 'test'|'live'|string $mode Whether the credential acts in test or live mode.
 * @property-read string $name Name of the key, CLI context, or workload identity.
 * @property-read string|null $organization_id Organization selected by the key's access scope, when available.
 * @property-read string|null $partner_app_install_id ID of the partner app install. Null when the API key is not linked to an install.
 * @property-read string|null $sandbox_id Sandbox the credential is bound to, present only in test mode.
 * @property-read list<string> $scopes Current granted API scopes, resolved at request time for full and read_only keys.
 */
class APIKeyAuthContext extends \Flint\FlintObject
{
    protected const FIELDS = ['access', 'api_key_id', 'auth_type', 'expires_at', 'merchant_id', 'mode', 'name', 'organization_id', 'partner_app_install_id', 'sandbox_id', 'scopes'];
}

<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read \Flint\Model\PartnerAppCredentialJWKSURL|null $jwks_url The registered JWKS URL. Present only when type is jwks_url.
 * @property-read string|null $last_used_at When the credential last authenticated the app. Updated at most once an hour, so it can lag the latest use by up to an hour. `null` when the credential has never been used.
 * @property-read list<'live'|'test'|string> $modes Modes this credential can mint partner app tokens for, in the order live, test. A mint for another mode returns 400 unauthorized_client. Set at creation and never changed.
 * @property-read string|null $name Name given to the credential when it was created. `null` when it has no name.
 * @property-read string $partner_app_credential_id Unique identifier for this partner app credential, prefixed `pacr_`.
 * @property-read string $partner_app_id ID of the partner app this credential authenticates.
 * @property-read \Flint\Model\PartnerAppCredentialPublicKey|null $public_key The registered public key. Present only when type is public_key.
 * @property-read 'active'|'removed'|string $status Whether the credential can authenticate the app now.
 * @property-read 'public_key'|'jwks_url'|'workload_identity'|string $type Credential type. Currently public_key, jwks_url, or workload_identity.
 * @property-read \Flint\Model\PartnerAppCredentialWorkloadIdentity|null $workload_identity The registered external OIDC identity. Present only when type is workload_identity.
 */
class PartnerAppCredential extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'jwks_url', 'last_used_at', 'modes', 'name', 'partner_app_credential_id', 'partner_app_id', 'public_key', 'status', 'type', 'workload_identity'];
    protected const TYPES = [
        'jwks_url' => \Flint\Model\PartnerAppCredentialJWKSURL::class,
        'public_key' => \Flint\Model\PartnerAppCredentialPublicKey::class,
        'workload_identity' => \Flint\Model\PartnerAppCredentialWorkloadIdentity::class,
    ] + parent::TYPES;
}

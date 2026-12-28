<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $audience The audience (`aud`) a token must carry. Flint's configured issuer URL when no audience was given at creation.
 * @property-read list<\Flint\Model\WorkloadIdentityClaimCondition> $claim_conditions Bounded value array of top-level scalar conditions checked for every assertion.
 * @property-read string $issuer Issuer (`iss`) of the external OIDC identity. Compared exactly.
 * @property-read 'generic'|'github_actions'|'gitlab_ci'|'google_cloud'|'aws'|'azure'|'kubernetes'|'circleci'|'buildkite'|'vercel'|'fly_io'|string $platform The platform Flint recognizes from the issuer. New platform values may be added.
 * @property-read string $subject The exact subject (`sub`) a token must carry.
 */
class PartnerAppCredentialWorkloadIdentity extends \Flint\FlintObject
{
    protected const FIELDS = ['audience', 'claim_conditions', 'issuer', 'platform', 'subject'];
    protected const TYPES = [
        'claim_conditions' => [\Flint\Model\WorkloadIdentityClaimCondition::class],
    ] + parent::TYPES;
}

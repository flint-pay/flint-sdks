<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $archived_at Time the identity was archived. Omitted before archival.
 * @property-read string $audience Audience (`aud`) a token must carry to match this identity. Set at creation and never changes.
 * @property-read list<\Flint\Model\WorkloadIdentityClaimCondition> $claim_conditions Bounded value array of top-level scalar claim conditions. Replaced as a whole on PATCH; [] clears it when the remaining policy is valid.
 * @property-read string $created_at Time the identity was created.
 * @property-read \Flint\Model\WorkloadIdentityCreator $created_by The user, API key, or workload identity whose request created this identity.
 * @property-read string $issuer Issuer (`iss`) of the external identity provider whose tokens this identity accepts. Set at creation and never changes.
 * @property-read string|null $last_used_at Most recent use. Omitted before the first use.
 * @property-read 'test'|'live'|string $mode Environment used for this resource or request.
 * @property-read string $name A label that helps you tell workload identities apart, 1 to 100 characters.
 * @property-read 'generic'|'github_actions'|'gitlab_ci'|'google_cloud'|'aws'|'azure'|'kubernetes'|'circleci'|'buildkite'|'vercel'|'fly_io'|string $platform Computed from the issuer. New platform values may be added.
 * @property-read string|null $sandbox_id The sandbox containing this identity. Present only in test mode.
 * @property-read list<string> $scopes Complete scope set granted to this identity. Replaced as a whole on PATCH.
 * @property-read 'active'|'inactive'|'archived'|string $status Whether the identity currently accepts token exchanges. Only active identities do.
 * @property-read string $subject Subject (`sub`) a token must carry, compared as subject_match says.
 * @property-read 'exact'|'glob'|string $subject_match How `subject` is compared with a token's `sub` claim.
 * @property-read string $updated_at Time the identity last changed.
 * @property-read int $version Positive concurrency version. Increases on policy and lifecycle changes.
 * @property-read string $workload_identity_id Unique identifier for this workload identity, prefixed `wid_`.
 */
class WorkloadIdentity extends \Flint\FlintObject
{
    protected const FIELDS = ['archived_at', 'audience', 'claim_conditions', 'created_at', 'created_by', 'issuer', 'last_used_at', 'mode', 'name', 'platform', 'sandbox_id', 'scopes', 'status', 'subject', 'subject_match', 'updated_at', 'version', 'workload_identity_id'];
    protected const TYPES = [
        'claim_conditions' => [\Flint\Model\WorkloadIdentityClaimCondition::class],
        'created_by' => \Flint\Model\WorkloadIdentityCreator::class,
    ] + parent::TYPES;
}

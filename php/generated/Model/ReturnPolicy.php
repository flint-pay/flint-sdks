<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string $current_return_policy_revision_id ID of the revision Flint judges new requests by.
 * @property-read \Flint\Model\ReturnPolicyRevision|null $current_revision Present only when `expand` includes `current_revision`; `null` when expanded and there is no related return policy revision.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read array<string, string> $metadata Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 * @property-read string $name Name of the policy.
 * @property-read string $return_policy_id Unique identifier for this return policy, prefixed `rpol_`.
 * @property-read 'active'|'inactive'|'archived'|string $status active policies apply to new Returns; inactive policies do not. Toggle active and inactive with PATCH status. Retire either with DELETE /v1/return-policies/{return_policy_id}.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 */
class ReturnPolicy extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'current_return_policy_revision_id', 'current_revision', 'external_reference_id', 'metadata', 'name', 'return_policy_id', 'status', 'updated_at', 'version'];
    protected const TYPES = [
        'current_revision' => \Flint\Model\ReturnPolicyRevision::class,
        'metadata' => ['*' => null],
    ] + parent::TYPES;
}

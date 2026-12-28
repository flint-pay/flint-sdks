<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $actor_id ID of the credential or user that confirmed authorization.
 * @property-read string $actor_type Type of credential or user that confirmed authorization.
 * @property-read 'license_key_pool_attestation'|string $entry_type Always license_key_pool_attestation for this kind of entry.
 * @property-read int $key_quantity Number of submitted keys in the batch, including keys already present. As with all key counts, fractional quantities are not supported.
 * @property-read string $occurred_at RFC3339 timestamp.
 * @property-read string $request_id ID of the upload request. Records created before server-minted request IDs keep their original ID.
 * @property-read string $resource_timeline_entry_id ID of the seller authorization entry.
 * @property-read string $statement_version Version of the authorization statement the caller confirmed.
 */
class ResourceTimelinePoolAttestationEntry extends \Flint\FlintObject
{
    protected const FIELDS = ['actor_id', 'actor_type', 'entry_type', 'key_quantity', 'occurred_at', 'request_id', 'resource_timeline_entry_id', 'statement_version'];
}

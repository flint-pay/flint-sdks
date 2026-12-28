<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'image_mutation'|string $entry_type Always `image_mutation` for this kind of entry.
 * @property-read int $image_version Version of the resource's image attachments after this change.
 * @property-read 'replaced'|string $mutation_kind The change made to the resource's images.
 * @property-read string $occurred_at RFC3339 timestamp.
 * @property-read string|null $request_id Records created before server-minted request IDs keep their original ID.
 * @property-read string $resource_timeline_entry_id ID of this timeline entry.
 */
class ResourceTimelineImageMutationEntry extends \Flint\FlintObject
{
    protected const FIELDS = ['entry_type', 'image_version', 'mutation_kind', 'occurred_at', 'request_id', 'resource_timeline_entry_id'];
}

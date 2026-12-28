<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $limit_bytes Maximum bytes available for the resource in the authenticated scope.
 * @property-read string|null $next_expiration_at RFC 3339 time when the next ready unattached image becomes eligible for cleanup, when known.
 * @property-read int $ready_unattached_bytes Stored bytes held by completed images that are not attached to a resource.
 * @property-read int $reserved_bytes Bytes reserved by in-progress resource mutations.
 * @property-read string $resource Stable resource name whose quota was exhausted.
 * @property-read int $used_bytes Bytes currently stored for the resource in the authenticated scope.
 */
class QuotaDetails extends \Flint\FlintObject
{
    protected const FIELDS = ['limit_bytes', 'next_expiration_at', 'ready_unattached_bytes', 'reserved_bytes', 'resource', 'used_bytes'];
}

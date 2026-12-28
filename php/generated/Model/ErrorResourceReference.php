<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $resource_id Public Flint ID of the referenced resource.
 * @property-read string $resource_type Stable public resource name for the referenced resource: a ResourceType value, or resource when the resource has no public type.
 * @property-read string|null $status Current public status of the referenced resource when available.
 */
class ErrorResourceReference extends \Flint\FlintObject
{
    protected const FIELDS = ['resource_id', 'resource_type', 'status'];
}

<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\FlintObject $after Value after the change. Null when the field was unset.
 * @property-read \Flint\FlintObject $before Value before the change. Null when the field was unset.
 * @property-read string $field Dot-separated field path on the resource described by this event.
 */
class ResourceTimelineFieldChange extends \Flint\FlintObject
{
    protected const FIELDS = ['after', 'before', 'field'];
}

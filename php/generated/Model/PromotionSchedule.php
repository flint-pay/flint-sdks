<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $ends_at Time after which the promotion can no longer apply, as an absolute RFC3339 timestamp. Omitted when it has no end time.
 * @property-read string|null $starts_at Earliest time the promotion can apply, as an absolute RFC3339 timestamp. Omitted when it has no start time.
 * @property-read string|null $timezone IANA zone the schedule was entered in, used for display. starts_at and ends_at are absolute timestamps, so this does not change when the promotion starts or ends.
 */
class PromotionSchedule extends \Flint\FlintObject
{
    protected const FIELDS = ['ends_at', 'starts_at', 'timezone'];
}

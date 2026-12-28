<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $ends_at Time when the rule stops applying. Omit for no end time.
 * @property-read string|null $starts_at Earliest time the rule applies. Omit for no start time.
 * @property-read string|null $timezone IANA timezone used for display. The timestamps are absolute.
 */
class LoyaltyEarningSchedule extends \Flint\FlintObject
{
    protected const FIELDS = ['ends_at', 'starts_at', 'timezone'];
}

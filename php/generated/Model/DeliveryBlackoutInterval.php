<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $end_local Local date and time the blackout ends, as `YYYY-MM-DDTHH:MM:SS` in the schedule's timezone.
 * @property-read string $start_local Local date and time the blackout starts, as `YYYY-MM-DDTHH:MM:SS` in the schedule's timezone.
 */
class DeliveryBlackoutInterval extends \Flint\FlintObject
{
    protected const FIELDS = ['end_local', 'start_local'];

    /** @return array{end_local: string, start_local: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}

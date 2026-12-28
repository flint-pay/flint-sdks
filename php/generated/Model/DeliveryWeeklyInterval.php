<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $end_minute Minute of the day the span ends, from 0 to 1439, in the schedule's timezone.
 * @property-read int $end_weekday Weekday the span ends, from 0 for Sunday to 6 for Saturday.
 * @property-read int $start_minute Minute of the day the span starts, from 0 to 1439, in the schedule's timezone.
 * @property-read int $start_weekday Weekday the span starts, from 0 for Sunday to 6 for Saturday.
 */
class DeliveryWeeklyInterval extends \Flint\FlintObject
{
    protected const FIELDS = ['end_minute', 'end_weekday', 'start_minute', 'start_weekday'];

    /** @return array{end_minute: int, end_weekday: int, start_minute: int, start_weekday: int} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}

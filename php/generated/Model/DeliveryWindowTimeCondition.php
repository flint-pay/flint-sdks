<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int|null $end_minute Minute of the day at which matching stops, counted from midnight in the window's timezone, from 1 to 1440 and after `start_minute`. The minute itself does not match. Send it with `start_minute`.
 * @property-read int|null $start_minute First minute of the day that matches, counted from midnight in the window's timezone, from 0 to 1439. Send it with `end_minute`.
 * @property-read list<string>|null $weekdays Lowercase weekday names, such as `monday`, with no duplicates. Omit it to match every weekday.
 */
class DeliveryWindowTimeCondition extends \Flint\FlintObject
{
    protected const FIELDS = ['end_minute', 'start_minute', 'weekdays'];
}

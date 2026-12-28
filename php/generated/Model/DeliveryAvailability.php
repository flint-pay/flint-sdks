<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\DeliveryBlackoutInterval>|null $blackout_intervals Local date-time spans in which no window is offered.
 * @property-read 'earlier'|'later'|string|null $dst_disambiguation Which of the two instants a local time means when a clock change makes it happen twice. Defaults to `earlier`.
 * @property-read int $maximum_scheduling_horizon_days How many days ahead windows are offered, from 1 to 365.
 * @property-read int $preparation_lead_time_seconds Notice the merchant needs before a window starts, in seconds. A buyer can choose a window until this long before it starts. Quotes offer only windows that can still be chosen, so a window already under way is not offered.
 * @property-read int|null $same_day_cutoff_minute Minute of the day, from 0 to 1439 in the schedule's timezone, after which today's windows are no longer offered. Omit it to apply no cutoff.
 * @property-read string $timezone Uses an IANA time zone name.
 * @property-read list<\Flint\Model\DeliveryWeeklyInterval> $weekly_intervals One to 100 weekly spans in which windows are offered. They cannot overlap.
 */
class DeliveryAvailability extends \Flint\FlintObject
{
    protected const FIELDS = ['blackout_intervals', 'dst_disambiguation', 'maximum_scheduling_horizon_days', 'preparation_lead_time_seconds', 'same_day_cutoff_minute', 'timezone', 'weekly_intervals'];
    protected const TYPES = [
        'blackout_intervals' => [\Flint\Model\DeliveryBlackoutInterval::class],
        'weekly_intervals' => [\Flint\Model\DeliveryWeeklyInterval::class],
    ] + parent::TYPES;
}

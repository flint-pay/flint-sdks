<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\DeliveryScheduleWindowRule|null $schedule_window Weekly schedule of delivery windows. Set only when `type` is `schedule_window`.
 * @property-read \Flint\Model\DeliveryTransitTimeRule|null $transit_time Handling and transit time. Set only when `type` is `transit_time`.
 * @property-read 'none'|'transit_time'|'schedule_window'|string $type How Flint estimates timing. Set the property named by this value.
 */
class DeliveryEstimateRule extends \Flint\FlintObject
{
    protected const FIELDS = ['schedule_window', 'transit_time', 'type'];
    protected const TYPES = [
        'schedule_window' => \Flint\Model\DeliveryScheduleWindowRule::class,
        'transit_time' => \Flint\Model\DeliveryTransitTimeRule::class,
    ] + parent::TYPES;
}

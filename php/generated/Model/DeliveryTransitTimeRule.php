<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\DeliveryBusinessDayRange $handling_days Business days the merchant needs to prepare the order.
 * @property-read \Flint\Model\DeliveryBusinessDayRange $transit_days Business days the order spends in transit.
 */
class DeliveryTransitTimeRule extends \Flint\FlintObject
{
    protected const FIELDS = ['handling_days', 'transit_days'];
    protected const TYPES = [
        'handling_days' => \Flint\Model\DeliveryBusinessDayRange::class,
        'transit_days' => \Flint\Model\DeliveryBusinessDayRange::class,
    ] + parent::TYPES;
}

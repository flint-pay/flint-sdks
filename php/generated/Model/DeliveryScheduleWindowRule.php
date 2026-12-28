<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\DeliveryAvailability $availability When windows can be offered.
 */
class DeliveryScheduleWindowRule extends \Flint\FlintObject
{
    protected const FIELDS = ['availability'];
    protected const TYPES = [
        'availability' => \Flint\Model\DeliveryAvailability::class,
    ] + parent::TYPES;
}

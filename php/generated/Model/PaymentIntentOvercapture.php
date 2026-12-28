<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $maximum_capturable_money The most one capture can collect. Equals capturable_money when status is unavailable.
 * @property-read 'available'|'unavailable'|string $status Whether the processor allows overcapturing this authorization. Can gain values; treat an unknown value as unavailable.
 */
class PaymentIntentOvercapture extends \Flint\FlintObject
{
    protected const FIELDS = ['maximum_capturable_money', 'status'];
    protected const TYPES = [
        'maximum_capturable_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

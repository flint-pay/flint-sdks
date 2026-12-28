<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'manual'|'daily'|'weekly'|'monthly'|'other'|string $interval Interval Flint switches your payouts to. Currently always daily.
 * @property-read \Flint\Model\Money $volume_threshold_money Volume of live payments captured in USD that triggers the switch.
 * @property-read int $volume_window_days Number of days, counting back from now, when live payments captured in USD count toward volume_threshold_money.
 */
class PayoutSettingsAutomaticIntervalChange extends \Flint\FlintObject
{
    protected const FIELDS = ['interval', 'volume_threshold_money', 'volume_window_days'];
    protected const TYPES = [
        'volume_threshold_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

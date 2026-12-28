<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $payments_count Succeeded payments captured in this bucket, restricted to the response currency. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 * @property-read string $period_end_at Exclusive bucket end instant, clipped to the resolved period. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 * @property-read string $period_start_at Inclusive start instant. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 * @property-read \Flint\Model\Money $volume_money Captured amounts for succeeded payments captured in this bucket, in the response currency. Excludes gift card and store credit redemptions. The half-open period [period_start_at, period_end_at) includes its start and excludes its end. Amounts and payments_count use currency; customer and subscription counts span currencies.
 */
class PaymentVolumeBucket extends \Flint\FlintObject
{
    protected const FIELDS = ['payments_count', 'period_end_at', 'period_start_at', 'volume_money'];
    protected const TYPES = [
        'volume_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

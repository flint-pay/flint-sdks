<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $live_merchant_count Live merchants counted toward live_merchant_limit. A merchant counts from the platform's first counted use on it and stops counting when its live grant is revoked.
 * @property-read array<string, \Flint\Model\Money> $monthly_volume_currency_options Fee-bearing live volume this calendar month (UTC), keyed by currency code.
 * @property-read string $observed_at When Flint last updated these counts. Counting trails the payments and onboarding calls it counts by a short delay.
 * @property-read string $resets_at When the monthly volume starts again from zero: the start of the next calendar month, UTC.
 */
class PartnerAppPlatformUsage extends \Flint\FlintObject
{
    protected const FIELDS = ['live_merchant_count', 'monthly_volume_currency_options', 'observed_at', 'resets_at'];
    protected const TYPES = [
        'monthly_volume_currency_options' => ['*' => \Flint\Model\Money::class],
    ] + parent::TYPES;
}

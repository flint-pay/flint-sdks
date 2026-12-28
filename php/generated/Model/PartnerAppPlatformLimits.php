<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $live_merchant_limit Live merchants the platform is expected to use a platform capability on: a succeeded live platform fee, or live onboarding through an install.
 * @property-read array<string, \Flint\Model\Money> $monthly_volume_limit_currency_options Monthly fee-bearing live volume, keyed by currency code: captured amounts of live payments whose platform fee succeeded, in each calendar month (UTC). Only USD today.
 * @property-read \Flint\Model\PartnerAppPlatformUsage $usage The platform's current usage against each limit. Usage is an observation: it changes without a write to the app, doesn't advance the app's version, and sends no event.
 */
class PartnerAppPlatformLimits extends \Flint\FlintObject
{
    protected const FIELDS = ['live_merchant_limit', 'monthly_volume_limit_currency_options', 'usage'];
    protected const TYPES = [
        'monthly_volume_limit_currency_options' => ['*' => \Flint\Model\Money::class],
        'usage' => \Flint\Model\PartnerAppPlatformUsage::class,
    ] + parent::TYPES;
}

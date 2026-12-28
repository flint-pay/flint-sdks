<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $estimated_merchant_count Merchants the platform expects to serve on Flint in the next 12 months, from 1 to 1,000,000.
 * @property-read \Flint\Model\Money $estimated_monthly_volume_money Monthly payment volume the platform expects across those merchants in 12 months. Above zero, in USD.
 * @property-read string $merchant_description The kinds of merchants the platform serves, in 1 to 500 characters.
 * @property-read string $merchant_onboarding_description How the platform onboards and monitors its merchants, in 1 to 2,000 characters.
 * @property-read string $product_description What the platform's product does, in 1 to 1,000 characters.
 * @property-read string $support_email Where the platform's merchants get support.
 * @property-read string|null $support_phone Support phone number in E.164 format, such as +14155550123. Optional.
 * @property-read string $website_url The platform's website, as an https URL.
 */
class PartnerAppPlatformProfile extends \Flint\FlintObject
{
    protected const FIELDS = ['estimated_merchant_count', 'estimated_monthly_volume_money', 'merchant_description', 'merchant_onboarding_description', 'product_description', 'support_email', 'support_phone', 'website_url'];
    protected const TYPES = [
        'estimated_monthly_volume_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int|float $percent Share of each platform fee Flint holds as a reserve, in percent: 20 means 20%.
 * @property-read int $release_delay_seconds How long Flint holds each fee's reserve share after the payment, in seconds. 10368000 is 120 days.
 */
class PartnerAppPlatformReserve extends \Flint\FlintObject
{
    protected const FIELDS = ['percent', 'release_delay_seconds'];
}

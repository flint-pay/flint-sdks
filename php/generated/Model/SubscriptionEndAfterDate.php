<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $end_date Last local calendar date allowed by the automatic end condition, in YYYY-MM-DD format.
 * @property-read string $timezone IANA timezone saved with the end date.
 * @property-read 'date'|string $type How this automatic end is measured.
 */
class SubscriptionEndAfterDate extends \Flint\FlintObject
{
    protected const FIELDS = ['end_date', 'timezone', 'type'];
}

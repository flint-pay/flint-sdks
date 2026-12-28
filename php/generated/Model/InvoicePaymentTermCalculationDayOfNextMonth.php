<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $day Day of the month. Later days clamp to the last day of the month.
 * @property-read int|null $days Calendar days after issue for net_days, or after the issue month's last day for days_after_month_end. Required only for those types.
 * @property-read 'day_of_next_month'|string $type How issue calculates the invoice's due date in the invoice timezone.
 */
class InvoicePaymentTermCalculationDayOfNextMonth extends \Flint\FlintObject
{
    protected const FIELDS = ['day', 'days', 'type'];
}

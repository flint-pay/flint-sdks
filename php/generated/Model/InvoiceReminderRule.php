<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $days_from_due Calendar days from the due date in the invoice timezone. Negative values send before it, zero sends on it, and positive values send after it.
 */
class InvoiceReminderRule extends \Flint\FlintObject
{
    protected const FIELDS = ['days_from_due'];

    /** @return array{days_from_due: int} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}

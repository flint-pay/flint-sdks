<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\InvoiceReminderRule> $rules Reminder dates relative to the invoice due date. At most 20 rules; [] disables scheduled reminders.
 */
class InvoiceReminderPolicy extends \Flint\FlintObject
{
    protected const FIELDS = ['rules'];
    protected const TYPES = [
        'rules' => [\Flint\Model\InvoiceReminderRule::class],
    ] + parent::TYPES;
}

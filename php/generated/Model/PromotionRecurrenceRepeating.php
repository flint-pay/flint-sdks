<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $period_count Number of charged payments for repeating recurrence. Omit for once and forever.
 * @property-read 'repeating' $type Apply the promotion to period_count charged subscription payments.
 */
class PromotionRecurrenceRepeating extends \Flint\FlintObject
{
    protected const FIELDS = ['period_count', 'type'];
}

<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int|null $period_count Number of charged payments for repeating recurrence. Omit for once and forever.
 * @property-read 'once' $type Apply the promotion to the first charged subscription payment.
 */
class PromotionRecurrenceOnce extends \Flint\FlintObject
{
    protected const FIELDS = ['period_count', 'type'];
}

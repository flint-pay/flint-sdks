<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $maximum_days The upper end of the estimated lead time in days.
 * @property-read int $minimum_days The lower end of the estimated lead time in days.
 */
class QuoteLeadTime extends \Flint\FlintObject
{
    protected const FIELDS = ['maximum_days', 'minimum_days'];

    /** @return array{maximum_days: int, minimum_days: int} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}

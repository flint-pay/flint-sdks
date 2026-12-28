<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $cycle_count Total charged billing cycles, including imported completed cycles.
 * @property-read 'cycles'|string $type How this automatic end is measured.
 */
class SubscriptionEndAfterCycles extends \Flint\FlintObject
{
    protected const FIELDS = ['cycle_count', 'type'];
}

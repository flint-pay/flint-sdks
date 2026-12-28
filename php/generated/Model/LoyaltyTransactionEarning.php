<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $name The rule's name when points were posted. Null when the rule had no name.
 * @property-read int $points Signed points contributed by this rule.
 * @property-read 'spend'|'order'|'item'|'enrollment'|string $type The type of the earning rule.
 */
class LoyaltyTransactionEarning extends \Flint\FlintObject
{
    protected const FIELDS = ['name', 'points', 'type'];
}

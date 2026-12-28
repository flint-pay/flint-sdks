<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $hold_days Number of days each new amount is scheduled to stay in reserve under the rolling policy.
 * @property-read int $percent Whole percentage of each eligible payment set aside under the rolling policy.
 * @property-read 'rolling'|string $type How the reserve is funded.
 */
class BalanceReservePolicyRolling extends \Flint\FlintObject
{
    protected const FIELDS = ['hold_days', 'percent', 'type'];
}

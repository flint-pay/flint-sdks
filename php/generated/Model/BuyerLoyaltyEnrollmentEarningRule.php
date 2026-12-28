<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $loyalty_earning_rule_id The owned rule ID. Omit on update to add a new rule.
 * @property-read string|null $name Name shown to buyers. Null when the rule has no name.
 * @property-read int $points Number of points earned each time this rule awards points.
 * @property-read \Flint\Model\LoyaltyEarningSchedule|null $schedule When the rule applies. Null when there is no schedule.
 * @property-read 'enrollment'|string $type Selects how the rule earns points.
 */
class BuyerLoyaltyEnrollmentEarningRule extends \Flint\FlintObject
{
    protected const FIELDS = ['loyalty_earning_rule_id', 'name', 'points', 'schedule', 'type'];
    protected const TYPES = [
        'schedule' => \Flint\Model\LoyaltyEarningSchedule::class,
    ] + parent::TYPES;
}

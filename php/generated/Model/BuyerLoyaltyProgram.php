<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at When the resource was created.
 * @property-read list<\Flint\Model\BuyerLoyaltyEnrollmentEarningRule|\Flint\Model\BuyerLoyaltyItemEarningRule|\Flint\Model\BuyerLoyaltyOrderEarningRule|\Flint\Model\BuyerLoyaltySpendEarningRule> $earning_rules Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect.
 * @property-read string $loyalty_program_id The program's Flint ID.
 * @property-read string $name Name of the program shown to buyers.
 * @property-read \Flint\Model\LoyaltyPointsName $points_name The singular and plural names of the program's points.
 * @property-read 'active'|'inactive'|string $status Whether the program is active or paused. Paused programs have status inactive.
 * @property-read string $updated_at When the resource last changed.
 */
class BuyerLoyaltyProgram extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'earning_rules', 'loyalty_program_id', 'name', 'points_name', 'status', 'updated_at'];
    protected const TYPES = [
        'earning_rules' => [['type' => ['enrollment' => \Flint\Model\BuyerLoyaltyEnrollmentEarningRule::class, 'item' => \Flint\Model\BuyerLoyaltyItemEarningRule::class, 'order' => \Flint\Model\BuyerLoyaltyOrderEarningRule::class, 'spend' => \Flint\Model\BuyerLoyaltySpendEarningRule::class]]],
        'points_name' => \Flint\Model\LoyaltyPointsName::class,
    ] + parent::TYPES;
}

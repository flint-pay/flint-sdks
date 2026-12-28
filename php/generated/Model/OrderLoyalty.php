<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool $can_apply_reward Whether the order can accept a reward and the program has an active reward available. Independent of any customer's balance.
 * @property-read int|null $earned_points Net points earned after refunds and funding changes. The recorded value is frozen once the loyalty account or program is archived. Points post asynchronously, usually seconds after the order is paid in full. Zero when the order did not earn. Null when the earning decision has yet to be recorded, including for a paid order with no customer yet.
 * @property-read int|null $estimated_points Estimated points from the order if paid now, excluding any enrollment bonus. The final amount can differ. Zero when the program is not earning or the customer would not earn. For an order with no customer and automatic enrollment enabled, the estimate assumes the buyer becomes a customer. A returning guest earns only after confirming their email. Null when the order is paid or closed.
 * @property-read string $loyalty_program_id The program evaluating this order or the program that made its earning decision.
 * @property-read \Flint\Model\LoyaltyPointsName $points_name The singular and plural names of the program's points.
 */
class OrderLoyalty extends \Flint\FlintObject
{
    protected const FIELDS = ['can_apply_reward', 'earned_points', 'estimated_points', 'loyalty_program_id', 'points_name'];
    protected const TYPES = [
        'points_name' => \Flint\Model\LoyaltyPointsName::class,
    ] + parent::TYPES;
}

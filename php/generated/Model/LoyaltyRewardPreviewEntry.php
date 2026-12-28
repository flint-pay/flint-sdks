<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool $can_apply Whether the customer can apply the reward now.
 * @property-read 'insufficient_points'|'not_eligible'|'already_applied'|'reward_limit_reached'|'not_offered'|'not_enrolled'|null|string|null $decline_reason Why the reward cannot be applied. Null when it can be applied.
 * @property-read string|null $description Catalog description. Null when the merchant has not provided one.
 * @property-read \Flint\Model\Money|null $discount_money The discount this reward would apply. Null when the reward cannot be applied.
 * @property-read string $loyalty_reward_id The reward being evaluated.
 * @property-read string $name The reward name shown to the customer.
 * @property-read int $points_cost Points the reward costs.
 */
class LoyaltyRewardPreviewEntry extends \Flint\FlintObject
{
    protected const FIELDS = ['can_apply', 'decline_reason', 'description', 'discount_money', 'loyalty_reward_id', 'name', 'points_cost'];
    protected const TYPES = [
        'discount_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\FlintObject|null $eligibility_rules Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions.
 * @property-read \Flint\FlintObject $item_rules Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories.
 * @property-read string $loyalty_earning_rule_id The owned rule ID. Omit on update to add a new rule.
 * @property-read string|null $name Name shown to buyers. Null when the rule has no name.
 * @property-read int $points Number of points earned each time this rule awards points.
 * @property-read \Flint\Model\LoyaltyEarningSchedule|null $schedule When the rule applies. Null when there is no schedule.
 * @property-read 'item'|string $type Selects how the rule earns points.
 */
class LoyaltyItemEarningRule extends \Flint\FlintObject
{
    protected const FIELDS = ['eligibility_rules', 'item_rules', 'loyalty_earning_rule_id', 'name', 'points', 'schedule', 'type'];
    protected const TYPES = [
        'schedule' => \Flint\Model\LoyaltyEarningSchedule::class,
    ] + parent::TYPES;
}

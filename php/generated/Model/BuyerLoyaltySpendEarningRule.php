<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\FlintObject|null $item_rules Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions.
 * @property-read string $loyalty_earning_rule_id The owned rule ID. Omit on update to add a new rule.
 * @property-read string|null $name Name shown to buyers. Null when the rule has no name.
 * @property-read int $points Number of points earned each time this rule awards points.
 * @property-read \Flint\Model\LoyaltyEarningSchedule|null $schedule When the rule applies. Null when there is no schedule.
 * @property-read \Flint\Model\BuyerLoyaltySpendEarningRuleSpendMoney $spend_money Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points.
 * @property-read 'spend'|string $type Selects how the rule earns points.
 */
class BuyerLoyaltySpendEarningRule extends \Flint\FlintObject
{
    protected const FIELDS = ['item_rules', 'loyalty_earning_rule_id', 'name', 'points', 'schedule', 'spend_money', 'type'];
    protected const TYPES = [
        'schedule' => \Flint\Model\LoyaltyEarningSchedule::class,
        'spend_money' => \Flint\Model\BuyerLoyaltySpendEarningRuleSpendMoney::class,
    ] + parent::TYPES;
}

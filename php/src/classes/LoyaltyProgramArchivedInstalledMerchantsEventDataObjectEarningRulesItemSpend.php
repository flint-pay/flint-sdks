<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read mixed $eligibility_rules
 * @property-read mixed $item_rules
 * @property-read string $loyalty_earning_rule_id
 * @property-read string|null $name
 * @property-read int $points
 * @property-read LoyaltyEarningSchedule|null $schedule
 * @property-read LoyaltyProgramArchivedInstalledMerchantsEventDataObjectEarningRulesItemSpendSpendMoney $spend_money
 * @property-read string $type
 * Presence-aware response; omitted optional fields return null. */
final class LoyaltyProgramArchivedInstalledMerchantsEventDataObjectEarningRulesItemSpend extends Model {
    /** @param array{'eligibility_rules': mixed, 'item_rules': mixed, 'loyalty_earning_rule_id': string, 'name': string|null, 'points': int, 'schedule': mixed, 'spend_money': object{'amount': string, 'currency': string}, 'type': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyProgramArchivedInstalledMerchantsEventDataObjectEarningRulesItemSpend')); }
    /** Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions. anyOf[1] (Value): {@see PromotionRuleGroup}. A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups. anyOf[2] (Value): null.
     * @return mixed
     */
    public function getEligibilityRules(): mixed { return $this->get('eligibility_rules'); }
    public function hasEligibilityRules(): bool { return $this->has('eligibility_rules'); }
    /** Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions. anyOf[1] (Value): {@see PromotionRuleGroup}. A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups. anyOf[2] (Value): null.
     * @return mixed
     */
    public function getItemRules(): mixed { return $this->get('item_rules'); }
    public function hasItemRules(): bool { return $this->has('item_rules'); }
    /** The owned rule ID. Omit on update to add a new rule. minLength: 1. pattern: ^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$.
     * @return string
     */
    public function getLoyaltyEarningRuleId(): string { return $this->get('loyalty_earning_rule_id'); }
    public function hasLoyaltyEarningRuleId(): bool { return $this->has('loyalty_earning_rule_id'); }
    /** Name shown to buyers. Null when the rule has no name. minLength: 1. maxLength: 255.
     * @return string|null
     */
    public function getName(): string|null { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** Number of points earned each time this rule awards points. Format: int64. minimum: 1. maximum: 1000000.
     * @return int
     */
    public function getPoints(): int { return $this->get('points'); }
    public function hasPoints(): bool { return $this->has('points'); }
    /** When the rule applies. Null when there is no schedule. anyOf[1] (Value): {@see LoyaltyEarningSchedule}. The time window in which an earning rule applies. anyOf[2] (Value): null.
     * @return LoyaltyEarningSchedule|null
     */
    public function getSchedule(): LoyaltyEarningSchedule|null { return $this->get('schedule'); }
    public function hasSchedule(): bool { return $this->has('schedule'); }
    /** Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points.
     * @return LoyaltyProgramArchivedInstalledMerchantsEventDataObjectEarningRulesItemSpendSpendMoney
     */
    public function getSpendMoney(): LoyaltyProgramArchivedInstalledMerchantsEventDataObjectEarningRulesItemSpendSpendMoney { return $this->get('spend_money'); }
    public function hasSpendMoney(): bool { return $this->has('spend_money'); }
    /** Selects how the rule earns points. Value enum: "spend".
     * @return string
     */
    public function getType(): string { return $this->get('type'); }
    public function hasType(): bool { return $this->has('type'); }
}

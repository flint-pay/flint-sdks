<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read PromotionRuleGroupPreviousAttributesInput|array<array-key, mixed>|\stdClass|null|null $eligibility_rules
 * @property-read PromotionRuleGroupPreviousAttributesInput|array<array-key, mixed>|\stdClass|null|null $item_rules
 * @property-read string|null $loyalty_earning_rule_id
 * @property-read string|null $name
 * @property-read int|null $points
 * @property-read LoyaltyEarningSchedulePreviousAttributesInput|array<array-key, mixed>|\stdClass|null $schedule
 * @property-read array{'amount'?: string|null, 'currency'?: string|null, ...}|object|null $spend_money
 * @property-read string|null $type
 * Presence-aware input; omitted fields throw when accessed. */
final class LoyaltySpendEarningRulePreviousAttributesInput extends Model {
    /** @param array{'eligibility_rules'?: PromotionRuleGroupPreviousAttributesInput|array<array-key, mixed>|\stdClass|null|null, 'item_rules'?: PromotionRuleGroupPreviousAttributesInput|array<array-key, mixed>|\stdClass|null|null, 'loyalty_earning_rule_id'?: string|null, 'name'?: string|null, 'points'?: int|null, 'schedule'?: LoyaltyEarningSchedulePreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'spend_money'?: array{'amount'?: string|null, 'currency'?: string|null, ...}|object|null, 'type'?: string|null, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltySpendEarningRulePreviousAttributesInput')); }
    /** Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions. anyOf[1] (Value): ({@see PromotionRuleGroupPreviousAttributesInput} or null). Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. Null when the rule has no additional conditions. anyOf[1].anyOf[1] (Value): {@see PromotionRuleGroupPreviousAttributesInput}. A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups. anyOf[1].anyOf[2] (Value): null. anyOf[2] (Value): null.
     * @return PromotionRuleGroupPreviousAttributesInput|array<array-key, mixed>|\stdClass|null|null
     * @throws SdkError When eligibility_rules is omitted; use hasEligibilityRules() or valueOrDefault().
     */
    public function getEligibilityRules(): mixed { return $this->get('eligibility_rules'); }
    public function hasEligibilityRules(): bool { return $this->has('eligibility_rules'); }
    /** Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions. anyOf[1] (Value): ({@see PromotionRuleGroupPreviousAttributesInput} or null). Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. Null when the rule has no additional conditions. anyOf[1].anyOf[1] (Value): {@see PromotionRuleGroupPreviousAttributesInput}. A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups. anyOf[1].anyOf[2] (Value): null. anyOf[2] (Value): null.
     * @return PromotionRuleGroupPreviousAttributesInput|array<array-key, mixed>|\stdClass|null|null
     * @throws SdkError When item_rules is omitted; use hasItemRules() or valueOrDefault().
     */
    public function getItemRules(): mixed { return $this->get('item_rules'); }
    public function hasItemRules(): bool { return $this->has('item_rules'); }
    /** The owned rule ID. Omit on update to add a new rule. anyOf[1] (Value): string. The owned rule ID. Omit on update to add a new rule. minLength: 1. pattern: ^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyer_01KEZF7C00DE33BV27G0AAT1KS". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When loyalty_earning_rule_id is omitted; use hasLoyaltyEarningRuleId() or valueOrDefault().
     */
    public function getLoyaltyEarningRuleId(): mixed { return $this->get('loyalty_earning_rule_id'); }
    public function hasLoyaltyEarningRuleId(): bool { return $this->has('loyalty_earning_rule_id'); }
    /** Name shown to buyers. Null when the rule has no name. anyOf[1] (Value): string. Name shown to buyers. Null when the rule has no name. minLength: 1. maxLength: 255. anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When name is omitted; use hasName() or valueOrDefault().
     */
    public function getName(): mixed { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** Number of points earned each time this rule awards points. anyOf[1] (Value): integer. Number of points earned each time this rule awards points. Format: int64. minimum: 1. maximum: 1000000. anyOf[2] (Value): null.
     * @return int|null
     * @throws SdkError When points is omitted; use hasPoints() or valueOrDefault().
     */
    public function getPoints(): mixed { return $this->get('points'); }
    public function hasPoints(): bool { return $this->has('points'); }
    /** When the rule applies. Null when there is no schedule. anyOf[1] (Value): {@see LoyaltyEarningSchedulePreviousAttributesInput}. anyOf[2] (Value): null.
     * @return LoyaltyEarningSchedulePreviousAttributesInput|array<array-key, mixed>|\stdClass|null
     * @throws SdkError When schedule is omitted; use hasSchedule() or valueOrDefault().
     */
    public function getSchedule(): mixed { return $this->get('schedule'); }
    public function hasSchedule(): bool { return $this->has('schedule'); }
    /** Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points. anyOf[1] (Value): object. anyOf[1].amount (Optional): integer string or null. Amount in cents required to earn one increment of points. anyOf[1].amount.anyOf[1] (Value): integer string. Amount in cents required to earn one increment of points. Use an integer string (decimal digits), not a floating-point number. Format: int64. minimum: 1. anyOf[1].amount.anyOf[2] (Value): null. anyOf[1].currency (Optional): string or null. Uses ISO 4217 currency codes. Value enum: "USD". anyOf[1].currency.anyOf[1] (Value): string. Uses ISO 4217 currency codes. Value enum: "USD". anyOf[1].currency.anyOf[2] (Value): null. anyOf[2] (Value): null.
     * @return array{'amount'?: string|null, 'currency'?: string|null, ...}|object|null
     * @throws SdkError When spend_money is omitted; use hasSpendMoney() or valueOrDefault().
     */
    public function getSpendMoney(): mixed { return $this->get('spend_money'); }
    public function hasSpendMoney(): bool { return $this->has('spend_money'); }
    /** Selects how the rule earns points. Value enum: "spend". anyOf[1] (Value): string. Selects how the rule earns points. Value enum: "spend". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When type is omitted; use hasType() or valueOrDefault().
     */
    public function getType(): mixed { return $this->get('type'); }
    public function hasType(): bool { return $this->has('type'); }
}

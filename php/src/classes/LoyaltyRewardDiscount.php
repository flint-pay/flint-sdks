<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read LoyaltyRewardDiscountApplicationMethodPercentOff|LoyaltyRewardDiscountApplicationMethodAmountOff|LoyaltyRewardDiscountApplicationMethodBuyXGetY|\stdClass $application_method
 * @property-read string $discount_class
 * @property-read mixed $eligibility_rules
 * Presence-aware response; omitted optional fields return null. */
final class LoyaltyRewardDiscount extends Model {
    /** @param array{'application_method': mixed, 'discount_class': string, 'eligibility_rules': mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyRewardDiscount')); }
    /** How the discount is calculated. A reward's discount effect. The type selects the fields required to calculate it.
     * @return LoyaltyRewardDiscountApplicationMethodPercentOff|LoyaltyRewardDiscountApplicationMethodAmountOff|LoyaltyRewardDiscountApplicationMethodBuyXGetY|\stdClass
     */
    public function getApplicationMethod(): LoyaltyRewardDiscountApplicationMethodPercentOff|LoyaltyRewardDiscountApplicationMethodAmountOff|LoyaltyRewardDiscountApplicationMethodBuyXGetY|\stdClass { return $this->get('application_method'); }
    public function hasApplicationMethod(): bool { return $this->has('application_method'); }
    /** Whether the deal discounts the order, line items, or service charges. Value enum: "order", "line_item", "service_charge".
     * @return string
     */
    public function getDiscountClass(): string { return $this->get('discount_class'); }
    public function hasDiscountClass(): bool { return $this->has('discount_class'); }
    /** Conditions for applying the deal. Null when there are no additional conditions. anyOf[1] (Value): {@see PromotionRuleGroup}. A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups. anyOf[2] (Value): null.
     * @return mixed
     */
    public function getEligibilityRules(): mixed { return $this->get('eligibility_rules'); }
    public function hasEligibilityRules(): bool { return $this->has('eligibility_rules'); }
}

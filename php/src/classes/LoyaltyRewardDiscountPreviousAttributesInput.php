<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read LoyaltyRewardApplicationMethodPreviousAttributesInput|array<array-key, mixed>|\stdClass|null $application_method
 * @property-read string|null $discount_class
 * @property-read PromotionRuleGroupPreviousAttributesInput|array<array-key, mixed>|\stdClass|null|null $eligibility_rules
 * Presence-aware input; omitted fields throw when accessed. */
final class LoyaltyRewardDiscountPreviousAttributesInput extends Model {
    /** @param array{'application_method'?: LoyaltyRewardApplicationMethodPreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'discount_class'?: string|null, 'eligibility_rules'?: PromotionRuleGroupPreviousAttributesInput|array<array-key, mixed>|\stdClass|null|null, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyRewardDiscountPreviousAttributesInput')); }
    /** How the discount is calculated. anyOf[1] (Value): {@see LoyaltyRewardApplicationMethodPreviousAttributesInput}. A reward's discount effect. The type selects the fields required to calculate it. anyOf[2] (Value): null.
     * @return LoyaltyRewardApplicationMethodPreviousAttributesInput|array<array-key, mixed>|\stdClass|null
     * @throws SdkError When application_method is omitted; use hasApplicationMethod() or valueOrDefault().
     */
    public function getApplicationMethod(): mixed { return $this->get('application_method'); }
    public function hasApplicationMethod(): bool { return $this->has('application_method'); }
    /** Whether the deal discounts the order, line items, or service charges. Value enum: "order", "line_item", "service_charge". anyOf[1] (Value): string. Whether the deal discounts the order, line items, or service charges. Value enum: "order", "line_item", "service_charge". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When discount_class is omitted; use hasDiscountClass() or valueOrDefault().
     */
    public function getDiscountClass(): mixed { return $this->get('discount_class'); }
    public function hasDiscountClass(): bool { return $this->has('discount_class'); }
    /** Conditions for applying the deal. Null when there are no additional conditions. anyOf[1] (Value): ({@see PromotionRuleGroupPreviousAttributesInput} or null). Conditions for applying the deal. Null when there are no additional conditions. anyOf[1].anyOf[1] (Value): {@see PromotionRuleGroupPreviousAttributesInput}. A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups. anyOf[1].anyOf[2] (Value): null. anyOf[2] (Value): null.
     * @return PromotionRuleGroupPreviousAttributesInput|array<array-key, mixed>|\stdClass|null|null
     * @throws SdkError When eligibility_rules is omitted; use hasEligibilityRules() or valueOrDefault().
     */
    public function getEligibilityRules(): mixed { return $this->get('eligibility_rules'); }
    public function hasEligibilityRules(): bool { return $this->has('eligibility_rules'); }
}

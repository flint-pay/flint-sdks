<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read array{'all': list<array{'attribute': string, 'currency_options'?: array<array-key, MoneyValueInput|array<array-key, mixed>|\stdClass>|\stdClass, 'operator': string, 'values'?: list<PromotionRuleValueRequestInput|array<array-key, mixed>|\stdClass>}|object|PromotionRuleGroupRequestInput|array<array-key, mixed>|\stdClass>}|object|array{'any': list<array{'attribute': string, 'currency_options'?: array<array-key, MoneyValueInput|array<array-key, mixed>|\stdClass>|\stdClass, 'operator': string, 'values'?: list<PromotionRuleValueRequestInput|array<array-key, mixed>|\stdClass>}|object|PromotionRuleGroupRequestInput|array<array-key, mixed>|\stdClass>}|object|null $eligibility_rules
 * @property-read array{'all': list<array{'attribute': string, 'currency_options'?: array<array-key, MoneyValueInput|array<array-key, mixed>|\stdClass>|\stdClass, 'operator': string, 'values'?: list<PromotionRuleValueRequestInput|array<array-key, mixed>|\stdClass>}|object|PromotionRuleGroupRequestInput|array<array-key, mixed>|\stdClass>}|object|array{'any': list<array{'attribute': string, 'currency_options'?: array<array-key, MoneyValueInput|array<array-key, mixed>|\stdClass>|\stdClass, 'operator': string, 'values'?: list<PromotionRuleValueRequestInput|array<array-key, mixed>|\stdClass>}|object|PromotionRuleGroupRequestInput|array<array-key, mixed>|\stdClass>}|object|null $item_rules
 * @property-read string $loyalty_earning_rule_id
 * @property-read string|null $name
 * @property-read int $points
 * @property-read array{'ends_at'?: string|\DateTimeInterface, 'starts_at'?: string|\DateTimeInterface, 'timezone'?: string}|object|null $schedule
 * @property-read array{'amount': string, 'currency': string}|object $spend_money
 * @property-read string $type
 * Presence-aware input; omitted fields throw when accessed. */
final class LoyaltySpendEarningRuleUpdateRequestInput extends Model {
    /** @param array{'eligibility_rules'?: array{'all': list<array{'attribute': string, 'currency_options'?: array<array-key, MoneyValueInput|array<array-key, mixed>|\stdClass>|\stdClass, 'operator': string, 'values'?: list<PromotionRuleValueRequestInput|array<array-key, mixed>|\stdClass>}|object|PromotionRuleGroupRequestInput|array<array-key, mixed>|\stdClass>}|object|array{'any': list<array{'attribute': string, 'currency_options'?: array<array-key, MoneyValueInput|array<array-key, mixed>|\stdClass>|\stdClass, 'operator': string, 'values'?: list<PromotionRuleValueRequestInput|array<array-key, mixed>|\stdClass>}|object|PromotionRuleGroupRequestInput|array<array-key, mixed>|\stdClass>}|object|null, 'item_rules'?: array{'all': list<array{'attribute': string, 'currency_options'?: array<array-key, MoneyValueInput|array<array-key, mixed>|\stdClass>|\stdClass, 'operator': string, 'values'?: list<PromotionRuleValueRequestInput|array<array-key, mixed>|\stdClass>}|object|PromotionRuleGroupRequestInput|array<array-key, mixed>|\stdClass>}|object|array{'any': list<array{'attribute': string, 'currency_options'?: array<array-key, MoneyValueInput|array<array-key, mixed>|\stdClass>|\stdClass, 'operator': string, 'values'?: list<PromotionRuleValueRequestInput|array<array-key, mixed>|\stdClass>}|object|PromotionRuleGroupRequestInput|array<array-key, mixed>|\stdClass>}|object|null, 'loyalty_earning_rule_id'?: string, 'name'?: string|null, 'points': int, 'schedule'?: array{'ends_at'?: string|\DateTimeInterface, 'starts_at'?: string|\DateTimeInterface, 'timezone'?: string}|object|null, 'spend_money': array{'amount': string, 'currency': string}|object, 'type': string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltySpendEarningRuleUpdateRequestInput')); }
    /** Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified. anyOf[1] (Value): {@see PromotionRuleGroupRequestInput}. A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups. anyOf[2] (Value): null.
     * @return array{'all': list<array{'attribute': string, 'currency_options'?: array<array-key, MoneyValueInput|array<array-key, mixed>|\stdClass>|\stdClass, 'operator': string, 'values'?: list<PromotionRuleValueRequestInput|array<array-key, mixed>|\stdClass>}|object|PromotionRuleGroupRequestInput|array<array-key, mixed>|\stdClass>}|object|array{'any': list<array{'attribute': string, 'currency_options'?: array<array-key, MoneyValueInput|array<array-key, mixed>|\stdClass>|\stdClass, 'operator': string, 'values'?: list<PromotionRuleValueRequestInput|array<array-key, mixed>|\stdClass>}|object|PromotionRuleGroupRequestInput|array<array-key, mixed>|\stdClass>}|object|null
     * @throws SdkError When eligibility_rules is omitted; use hasEligibilityRules() or valueOrDefault().
     */
    public function getEligibilityRules(): mixed { return $this->get('eligibility_rules'); }
    public function hasEligibilityRules(): bool { return $this->has('eligibility_rules'); }
    /** Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories. anyOf[1] (Value): {@see PromotionRuleGroupRequestInput}. A rule group is an object with exactly one nonempty all (AND) or any (OR) array of rules or nested groups. Arrays, empty groups, and a rules key are invalid. Omit the field for no rules, or send null where the field is clearable. Responses list rules before nested groups. Under any, a nested group containing only one rule reads back as that rule. Under all, nested groups keep their boundaries to preserve matched_items.subtotal scope. These deterministic normalizations stabilize after one round trip. matched_items.subtotal sums the line items matched by the line_item.* rules in the same all group, including its nested groups. anyOf[2] (Value): null.
     * @return array{'all': list<array{'attribute': string, 'currency_options'?: array<array-key, MoneyValueInput|array<array-key, mixed>|\stdClass>|\stdClass, 'operator': string, 'values'?: list<PromotionRuleValueRequestInput|array<array-key, mixed>|\stdClass>}|object|PromotionRuleGroupRequestInput|array<array-key, mixed>|\stdClass>}|object|array{'any': list<array{'attribute': string, 'currency_options'?: array<array-key, MoneyValueInput|array<array-key, mixed>|\stdClass>|\stdClass, 'operator': string, 'values'?: list<PromotionRuleValueRequestInput|array<array-key, mixed>|\stdClass>}|object|PromotionRuleGroupRequestInput|array<array-key, mixed>|\stdClass>}|object|null
     * @throws SdkError When item_rules is omitted; use hasItemRules() or valueOrDefault().
     */
    public function getItemRules(): mixed { return $this->get('item_rules'); }
    public function hasItemRules(): bool { return $this->has('item_rules'); }
    /** The owned rule ID. Omit on update to add a new rule. minLength: 1. pattern: ^lyer_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyer_01KEZF7C00DE33BV27G0AAT1KS".
     * @return string
     * @throws SdkError When loyalty_earning_rule_id is omitted; use hasLoyaltyEarningRuleId() or valueOrDefault().
     */
    public function getLoyaltyEarningRuleId(): string { return $this->get('loyalty_earning_rule_id'); }
    public function hasLoyaltyEarningRuleId(): bool { return $this->has('loyalty_earning_rule_id'); }
    /** Name shown to buyers. Send null for an unnamed rule. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: 1. maxLength: 255.
     * @return string|null
     * @throws SdkError When name is omitted; use hasName() or valueOrDefault().
     */
    public function getName(): string|null { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** Number of points earned each time this rule awards points. Format: int64. minimum: 1. maximum: 1000000.
     * @return int
     * @throws SdkError When points is omitted; use hasPoints() or valueOrDefault().
     */
    public function getPoints(): int { return $this->get('points'); }
    public function hasPoints(): bool { return $this->has('points'); }
    /** When the rule applies. Null when there is no schedule. anyOf[1] (Value): {@see LoyaltyEarningScheduleRequestInput}. Replaced as a whole: send every schedule field you want to keep. minProperties: 1. anyOf[2] (Value): null.
     * @return array{'ends_at'?: string|\DateTimeInterface, 'starts_at'?: string|\DateTimeInterface, 'timezone'?: string}|object|null
     * @throws SdkError When schedule is omitted; use hasSchedule() or valueOrDefault().
     */
    public function getSchedule(): mixed { return $this->get('schedule'); }
    public function hasSchedule(): bool { return $this->has('schedule'); }
    /** Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points. amount (Required): integer string. Amount in cents required to earn one increment of points. Use an integer string (decimal digits), not a floating-point number. Format: int64. minimum: 1. currency (Required): string. Uses ISO 4217 currency codes. Value enum: "USD".
     * @return array{'amount': string, 'currency': string}|object
     * @throws SdkError When spend_money is omitted; use hasSpendMoney() or valueOrDefault().
     */
    public function getSpendMoney(): array|object { return $this->get('spend_money'); }
    public function hasSpendMoney(): bool { return $this->has('spend_money'); }
    /** Selects how the rule earns points. Value enum: "spend".
     * @return string
     * @throws SdkError When type is omitted; use hasType() or valueOrDefault().
     */
    public function getType(): string { return $this->get('type'); }
    public function hasType(): bool { return $this->has('type'); }
}

<?php
declare(strict_types=1);
namespace Flint;
/** Presence-aware input; omitted fields throw when accessed. */
final class LoyaltyRewardApplicationMethodRequestInput extends Model {
    /** @param array{'allocation'?: string, 'calculation_basis'?: string, 'discounted_item_rules'?: PromotionRuleGroupRequestInput|array<array-key, mixed>|\stdClass, 'max_discounted_quantity'?: int, 'percent_off': int|float, 'type': string}|object|array{'allocation'?: string, 'amount_off_money': array{'amount': string, 'currency': string}|object, 'calculation_basis'?: string, 'currency_options'?: array<array-key, array{'amount': string, 'currency': string}|object>|\stdClass, 'discounted_item_rules'?: PromotionRuleGroupRequestInput|array<array-key, mixed>|\stdClass, 'type': string}|object|array{'allocation'?: string, 'buy_min_quantity': int, 'calculation_basis'?: string, 'discounted_item_rules': PromotionRuleGroupRequestInput|array<array-key, mixed>|\stdClass, 'get_percent_off': int|float, 'get_quantity': int, 'max_applications_per_order'?: int, 'qualifying_item_rules': PromotionRuleGroupRequestInput|array<array-key, mixed>|\stdClass, 'reward_selection'?: string, 'type': string}|object $values */
    public function __construct(mixed $values, array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyRewardApplicationMethodRequestInput')); }
}

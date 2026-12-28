<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   loyalty_program_id?: string, // Exact loyalty program ID.
 *   status?: list<'active'|'inactive'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type PromotionRuleGroupInput mixed
 * @phpstan-type LoyaltyRewardPercentOffMethodInput array{
 *   allocation?: 'each'|'across', // How the effect is applied across the matched items or charges. each applies the effect to every matched item independently: a fixed amount_off is charged per item (10 USD off 3 items discounts 30 USD, each capped at the item price), and a percent_off is taken from each item. across applies the effect once to the matched set as a whole: a fixed amount_off is the whole amount one time (10 USD off the group total, not prorated per item), and a percent_off is taken from the combined subtotal. For percent_off the two produce the same total and differ only in how the discount is attributed to individual line items; for amount_off they differ by the number of matched items, so set it deliberately. Defaults to each for line_item and service_charge promotions and across for order promotions. max_discounted_quantity requires each.
 *   calculation_basis?: 'subtotal_pre_tax'|'subtotal_post_tax', // What a merchandise discount is calculated from. Omitted means `subtotal_pre_tax`. Not used by service_charge promotions; sending it there returns `400 INVALID_REQUEST`.
 *   discounted_item_rules?: PromotionRuleGroupInput, // Which line items receive the discount. Required for service_charge promotions, and for line_item promotions whose eligibility_rules include any non-line-item condition (for example order.subtotal or a customer condition). It is optional only when eligibility_rules consist entirely of line_item.* conditions (plus matched_items.subtotal), in which case the matched items are used as the target. Omitting it otherwise returns `400 INVALID_REQUEST` with `param` naming this field.
 *   max_discounted_quantity?: int, // Maximum number of matched units that receive the discount. Only valid when type is percent_off, and requires allocation each. Sending it with amount_off or buy_x_get_y returns `400 INVALID_REQUEST` naming this field. Whole-number quantity; fractional quantities are not supported. Flint discounts the first matched units in line-item order (the order items were added), not the cheapest.
 *   percent_off: int|float, // Percentage to discount, from 1 to 100.
 *   type: 'percent_off', // Selects the percent_off discount effect and its allowed fields.
 * }
 * @phpstan-type LoyaltyRewardAmountOffMethodInput array{
 *   allocation?: 'each'|'across', // How the effect is applied across the matched items or charges. each applies the effect to every matched item independently: a fixed amount_off is charged per item (10 USD off 3 items discounts 30 USD, each capped at the item price), and a percent_off is taken from each item. across applies the effect once to the matched set as a whole: a fixed amount_off is the whole amount one time (10 USD off the group total, not prorated per item), and a percent_off is taken from the combined subtotal. For percent_off the two produce the same total and differ only in how the discount is attributed to individual line items; for amount_off they differ by the number of matched items, so set it deliberately. Defaults to each for line_item and service_charge promotions and across for order promotions. max_discounted_quantity requires each.
 *   amount_off_money: array{
 *   amount: int, // Positive amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }, // Positive fixed discount in the primary currency. allocation determines whether it applies to each matched item or once across the matched set.
 *   calculation_basis?: 'subtotal_pre_tax'|'subtotal_post_tax', // What a merchandise discount is calculated from. Omitted means `subtotal_pre_tax`. Not used by service_charge promotions; sending it there returns `400 INVALID_REQUEST`.
 *   currency_options?: array<string, array{
 *   amount: int, // Positive amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }>, // Alternative positive fixed discounts, keyed by currency code. Each Money currency must match its key.
 *   discounted_item_rules?: PromotionRuleGroupInput, // Which line items receive the discount. Required for service_charge promotions, and for line_item promotions whose eligibility_rules include any non-line-item condition (for example order.subtotal or a customer condition). It is optional only when eligibility_rules consist entirely of line_item.* conditions (plus matched_items.subtotal), in which case the matched items are used as the target. Omitting it otherwise returns `400 INVALID_REQUEST` with `param` naming this field.
 *   type: 'amount_off', // Selects the amount_off discount effect and its allowed fields.
 * }
 * @phpstan-type LoyaltyRewardBuyXGetYMethodInput array{
 *   allocation?: 'each'|'across', // How the effect is applied across the matched items or charges. each applies the effect to every matched item independently: a fixed amount_off is charged per item (10 USD off 3 items discounts 30 USD, each capped at the item price), and a percent_off is taken from each item. across applies the effect once to the matched set as a whole: a fixed amount_off is the whole amount one time (10 USD off the group total, not prorated per item), and a percent_off is taken from the combined subtotal. For percent_off the two produce the same total and differ only in how the discount is attributed to individual line items; for amount_off they differ by the number of matched items, so set it deliberately. Defaults to each for line_item and service_charge promotions and across for order promotions. max_discounted_quantity requires each.
 *   buy_min_quantity: int, // Number of qualifying units needed for one application of a buy_x_get_y promotion. Whole-number quantity; fractional quantities are not supported.
 *   calculation_basis?: 'subtotal_pre_tax'|'subtotal_post_tax', // What a merchandise discount is calculated from. Omitted means `subtotal_pre_tax`. Not used by service_charge promotions; sending it there returns `400 INVALID_REQUEST`.
 *   discounted_item_rules: PromotionRuleGroupInput, // Which line items receive the discount. Required for service_charge promotions, and for line_item promotions whose eligibility_rules include any non-line-item condition (for example order.subtotal or a customer condition). It is optional only when eligibility_rules consist entirely of line_item.* conditions (plus matched_items.subtotal), in which case the matched items are used as the target. Omitting it otherwise returns `400 INVALID_REQUEST` with `param` naming this field.
 *   get_percent_off: int|float, // Percentage to discount from reward items, from 1 to 100. Use 100 to make the reward items free.
 *   get_quantity: int, // Maximum number of reward units discounted per application of a buy_x_get_y promotion. Whole-number quantity; fractional quantities are not supported.
 *   max_applications_per_order?: int, // Maximum number of times the buy_x_get_y promotion can apply to one order. Omit for no limit beyond the qualifying and reward quantities.
 *   qualifying_item_rules: PromotionRuleGroupInput, // Rules that identify the items counted toward buy_min_quantity for a buy_x_get_y promotion.
 *   reward_selection?: 'cheapest'|'highest_price'|'first_added', // Which matching reward items receive the discount: the cheapest, the highest priced, or those added first to the order. Defaults to cheapest.
 *   type: 'buy_x_get_y', // Selects the buy_x_get_y discount effect and its allowed fields.
 * }
 * @phpstan-type LoyaltyRewardApplicationMethodInput LoyaltyRewardPercentOffMethodInput|LoyaltyRewardAmountOffMethodInput|LoyaltyRewardBuyXGetYMethodInput
 * @phpstan-type LoyaltyRewardDiscountInput array{
 *   application_method: LoyaltyRewardApplicationMethodInput, // The complete discount effect to apply.
 *   discount_class?: 'order'|'line_item'|'service_charge', // What the deal discounts. The default is order.
 *   eligibility_rules?: PromotionRuleGroupInput|null, // Conditions for applying the deal. Send null to clear all eligibility conditions.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type CreateLoyaltyRewardRequest array{
 *   description?: string|null, // Description shown to buyers.
 *   discount: LoyaltyRewardDiscountInput, // Replaced as a whole: send every field you want to keep. If you omit discount_class, the new deal uses order. Omitted or null eligibility_rules leaves the deal open to all qualifying items or orders.
 *   loyalty_program_id: string, // The program's Flint ID.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name: string, // Name shown in the catalog and on an order's discount line. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   points_cost: int, // Number of points required for this reward.
 *   status?: 'active'|'inactive', // Set active to offer the reward or inactive to pause it.
 *   type: 'discount', // The reward's kind. Set on create.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Version last read by the caller.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateLoyaltyRewardRequest array{
 *   description?: string|null, // Description shown to buyers. Send null to clear it.
 *   discount?: LoyaltyRewardDiscountInput, // Replaced as a whole: send every field you want to keep. If you omit discount_class, the new deal uses order. Omitted or null eligibility_rules leaves the deal open to all qualifying items or orders.
 *   expected_version?: int, // Version last read by the caller. Required when you send discount.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name?: string, // Name shown in the catalog and on an order's discount line. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   points_cost?: int, // Number of points required for this reward.
 *   status?: 'active'|'inactive', // Set active to offer the reward or inactive to pause it.
 * }
 */
final class LoyaltyRewards extends \Flint\Core\Service
{
    /**
     * List loyalty rewards
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\LoyaltyReward>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/loyalty-rewards', [], $params, null);
    }

    /**
     * Create a loyalty reward
     *
     * @param CreateLoyaltyRewardRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\LoyaltyReward
    {
        return $this->api->call('POST /v1/loyalty-rewards', [], $params, $idempotencyKey);
    }

    /**
     * Archive a loyalty reward
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $loyaltyRewardId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\LoyaltyReward
    {
        return $this->api->call('DELETE /v1/loyalty-rewards/{loyalty_reward_id}', [$loyaltyRewardId], $params, $idempotencyKey);
    }

    /**
     * Get a loyalty reward
     *
     * @throws \Flint\FlintException
     */
    public function get(string $loyaltyRewardId): \Flint\Model\LoyaltyReward
    {
        return $this->api->call('GET /v1/loyalty-rewards/{loyalty_reward_id}', [$loyaltyRewardId], null, null);
    }

    /**
     * Update a loyalty reward
     *
     * @param UpdateLoyaltyRewardRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $loyaltyRewardId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\LoyaltyReward
    {
        return $this->api->call('PATCH /v1/loyalty-rewards/{loyalty_reward_id}', [$loyaltyRewardId], $params, $idempotencyKey);
    }
}

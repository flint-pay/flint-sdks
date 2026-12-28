<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'active'|'inactive'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type PromotionRuleGroupInput mixed
 * @phpstan-type LoyaltyEarningScheduleInput array{
 *   ends_at?: string|\DateTimeInterface, // Time when the rule stops applying.
 *   starts_at?: string|\DateTimeInterface, // Earliest time the rule applies.
 *   timezone?: string, // IANA timezone used for display.
 * }
 * @phpstan-type LoyaltySpendEarningRuleCreateInput array{
 *   eligibility_rules?: PromotionRuleGroupInput|null, // Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified.
 *   item_rules?: PromotionRuleGroupInput|null, // Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories.
 *   name?: string|null, // Name shown to buyers. Send null for an unnamed rule. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   points: int, // Number of points earned each time this rule awards points.
 *   schedule?: LoyaltyEarningScheduleInput|null, // When the rule applies. Null when there is no schedule.
 *   spend_money: array{
 *   amount: int, // Amount in cents required to earn one increment of points.
 *   currency: 'USD', // Uses ISO 4217 currency codes.
 * }, // Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points.
 *   type: 'spend', // Selects how the rule earns points.
 * }
 * @phpstan-type LoyaltyOrderEarningRuleCreateInput array{
 *   eligibility_rules?: PromotionRuleGroupInput|null, // Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified.
 *   name?: string|null, // Name shown to buyers. Send null for an unnamed rule. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   points: int, // Number of points earned each time this rule awards points.
 *   schedule?: LoyaltyEarningScheduleInput|null, // When the rule applies. Null when there is no schedule.
 *   type: 'order', // Selects how the rule earns points.
 * }
 * @phpstan-type LoyaltyItemEarningRuleCreateInput array{
 *   eligibility_rules?: PromotionRuleGroupInput|null, // Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified.
 *   item_rules: PromotionRuleGroupInput, // Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories.
 *   name?: string|null, // Name shown to buyers. Send null for an unnamed rule. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   points: int, // Number of points earned each time this rule awards points.
 *   schedule?: LoyaltyEarningScheduleInput|null, // When the rule applies. Null when there is no schedule.
 *   type: 'item', // Selects how the rule earns points.
 * }
 * @phpstan-type LoyaltyEnrollmentEarningRuleCreateInput array{
 *   name?: string|null, // Name shown to buyers. Send null for an unnamed rule. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   points: int, // Number of points earned each time this rule awards points.
 *   schedule?: LoyaltyEarningScheduleInput|null, // When the rule applies. Null when there is no schedule.
 *   type: 'enrollment', // Selects how the rule earns points.
 * }
 * @phpstan-type LoyaltyEarningRuleCreateInput LoyaltySpendEarningRuleCreateInput|LoyaltyOrderEarningRuleCreateInput|LoyaltyItemEarningRuleCreateInput|LoyaltyEnrollmentEarningRuleCreateInput
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type LoyaltyPointsNameInput array{
 *   plural: string, // What multiple points are called. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   singular: string, // What one point is called. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 * }
 * @phpstan-type CreateLoyaltyProgramRequest array{
 *   automatic_enrollment_enabled?: bool, // Automatically enrolls an eligible customer on their first paid order.
 *   earning_enabled?: bool, // Controls new order earning decisions. Existing earned points can still be taken back after refunds.
 *   earning_rules?: list<LoyaltyEarningRuleCreateInput>, // Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect. Omit to start with an empty collection.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name: string, // Name of the program shown to buyers. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   points_name?: LoyaltyPointsNameInput, // Send the singular and plural names buyers will see.
 *   redemption_enabled?: bool, // Allows new reward applications while the program is active.
 *   status?: 'active'|'inactive', // Set active to make the program available or inactive to pause it.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Version last read by the caller.
 * }
 * @phpstan-type LoyaltySpendEarningRuleUpdateInput array{
 *   eligibility_rules?: PromotionRuleGroupInput|null, // Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified.
 *   item_rules?: PromotionRuleGroupInput|null, // Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories.
 *   loyalty_earning_rule_id?: string, // The owned rule ID. Omit on update to add a new rule.
 *   name?: string|null, // Name shown to buyers. Send null for an unnamed rule. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   points: int, // Number of points earned each time this rule awards points.
 *   schedule?: LoyaltyEarningScheduleInput|null, // When the rule applies. Null when there is no schedule.
 *   spend_money: array{
 *   amount: int, // Amount in cents required to earn one increment of points.
 *   currency: 'USD', // Uses ISO 4217 currency codes.
 * }, // Replaced as a whole: send the amount and currency. Each full unit of this spend earns the rule's points.
 *   type: 'spend', // Selects how the rule earns points.
 * }
 * @phpstan-type LoyaltyOrderEarningRuleUpdateInput array{
 *   eligibility_rules?: PromotionRuleGroupInput|null, // Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified.
 *   loyalty_earning_rule_id?: string, // The owned rule ID. Omit on update to add a new rule.
 *   name?: string|null, // Name shown to buyers. Send null for an unnamed rule. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   points: int, // Number of points earned each time this rule awards points.
 *   schedule?: LoyaltyEarningScheduleInput|null, // When the rule applies. Null when there is no schedule.
 *   type: 'order', // Selects how the rule earns points.
 * }
 * @phpstan-type LoyaltyItemEarningRuleUpdateInput array{
 *   eligibility_rules?: PromotionRuleGroupInput|null, // Matches orders by order.subtotal, order.merchandise_subtotal_before_discounts, order.merchandise_subtotal_after_line_item_discounts, customer.segment, or customer.is_merchant_verified.
 *   item_rules: PromotionRuleGroupInput, // Matches eligible items by line_item.product_id, line_item.variant_id, line_item.bundle_id, or line_item.categories.
 *   loyalty_earning_rule_id?: string, // The owned rule ID. Omit on update to add a new rule.
 *   name?: string|null, // Name shown to buyers. Send null for an unnamed rule. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   points: int, // Number of points earned each time this rule awards points.
 *   schedule?: LoyaltyEarningScheduleInput|null, // When the rule applies. Null when there is no schedule.
 *   type: 'item', // Selects how the rule earns points.
 * }
 * @phpstan-type LoyaltyEnrollmentEarningRuleUpdateInput array{
 *   loyalty_earning_rule_id?: string, // The owned rule ID. Omit on update to add a new rule.
 *   name?: string|null, // Name shown to buyers. Send null for an unnamed rule. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   points: int, // Number of points earned each time this rule awards points.
 *   schedule?: LoyaltyEarningScheduleInput|null, // When the rule applies. Null when there is no schedule.
 *   type: 'enrollment', // Selects how the rule earns points.
 * }
 * @phpstan-type LoyaltyEarningRuleUpdateInput LoyaltySpendEarningRuleUpdateInput|LoyaltyOrderEarningRuleUpdateInput|LoyaltyItemEarningRuleUpdateInput|LoyaltyEnrollmentEarningRuleUpdateInput
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateLoyaltyProgramRequest array{
 *   automatic_enrollment_enabled?: bool, // Automatically enrolls an eligible customer on their first paid order.
 *   earning_enabled?: bool, // Controls new order earning decisions. Existing earned points can still be taken back after refunds.
 *   earning_rules?: list<LoyaltyEarningRuleUpdateInput>, // Owned members of the program. The rules add together and are returned in ID order. The order you send them in has no effect. Replaces the whole collection. Each rule you send replaces that rule in full. Keep a rule's ID to update it, omit the ID to add a rule, and leave out a rule to remove it. Send an empty array to remove every rule. Sending earning_rules requires expected_version.
 *   expected_version?: int, // Version last read by the caller. Required when you send earning_rules.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name?: string, // Name of the program shown to buyers. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   points_name?: LoyaltyPointsNameInput, // Replaced as a whole: send both the singular and plural names.
 *   redemption_enabled?: bool, // Allows new reward applications while the program is active.
 *   status?: 'active'|'inactive', // Set active to make the program available or inactive to pause it.
 * }
 */
final class LoyaltyPrograms extends \Flint\Core\Service
{
    /**
     * List loyalty programs
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\LoyaltyProgram>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/loyalty-programs', [], $params, null);
    }

    /**
     * Create a loyalty program
     *
     * @param CreateLoyaltyProgramRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\LoyaltyProgram
    {
        return $this->api->call('POST /v1/loyalty-programs', [], $params, $idempotencyKey);
    }

    /**
     * Archive a loyalty program
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $loyaltyProgramId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\LoyaltyProgram
    {
        return $this->api->call('DELETE /v1/loyalty-programs/{loyalty_program_id}', [$loyaltyProgramId], $params, $idempotencyKey);
    }

    /**
     * Get a loyalty program
     *
     * @throws \Flint\FlintException
     */
    public function get(string $loyaltyProgramId): \Flint\Model\LoyaltyProgram
    {
        return $this->api->call('GET /v1/loyalty-programs/{loyalty_program_id}', [$loyaltyProgramId], null, null);
    }

    /**
     * Update a loyalty program
     *
     * @param UpdateLoyaltyProgramRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $loyaltyProgramId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\LoyaltyProgram
    {
        return $this->api->call('PATCH /v1/loyalty-programs/{loyalty_program_id}', [$loyaltyProgramId], $params, $idempotencyKey);
    }
}

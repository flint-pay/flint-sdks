<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'active'|'inactive'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   availability?: list<'available'|'inactive'|'archived'|'not_yet_started'|'expired'|'exhausted'|'no_active_codes'>, // Filter by whether a promotion can apply now or why it cannot. available matches available: true; every other value matches unavailable_reason. This filter is ANDed with status. Archived promotions still require status=archived. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   query?: string, // Search across promotion ID, external reference ID, name, display name, description, and promotion codes. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as promo_01.
 *   product_id?: string, // Filter to promotions with an explicit product target rule. Universal promotions are not included by catalog target filters.
 *   variant_id?: string, // Filter to promotions with an explicit variant target rule. Universal promotions are not included by catalog target filters.
 *   bundle_id?: string, // Filter to promotions with an explicit bundle target rule. Universal promotions are not included by catalog target filters.
 *   category_handle?: string, // Filter to promotions with an explicit category target rule. Universal promotions are not included by catalog target filters.
 *   redemption_type?: list<'automatic'|'code'>, // Filter by promotion redemption type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   discount_class?: list<'order'|'line_item'|'service_charge'>, // Filter by promotion discount class. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   sort_by?: 'name'|'created_at'|'updated_at', // Field to sort by. Defaults to created_at; ties are broken by promotion_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 * }
 * @phpstan-type PromotionRuleGroupInput mixed
 * @phpstan-type PromotionRecurrenceOnceInput array{
 *   period_count?: int, // Number of charged payments for repeating recurrence. Omit for once and forever.
 *   type: 'once', // Use once for the first charged payment, repeating for a fixed number of charged payments, or forever for every payment. period_count is required only for repeating.
 * }
 * @phpstan-type PromotionRecurrenceRepeatingInput array{
 *   period_count: int, // Number of charged payments for repeating recurrence. Omit for once and forever.
 *   type: 'repeating', // Use once for the first charged payment, repeating for a fixed number of charged payments, or forever for every payment. period_count is required only for repeating.
 * }
 * @phpstan-type PromotionRecurrenceForeverInput array{
 *   period_count?: int, // Number of charged payments for repeating recurrence. Omit for once and forever.
 *   type: 'forever', // Use once for the first charged payment, repeating for a fixed number of charged payments, or forever for every payment. period_count is required only for repeating.
 * }
 * @phpstan-type PromotionRecurrenceInput PromotionRecurrenceOnceInput|PromotionRecurrenceRepeatingInput|PromotionRecurrenceForeverInput
 * @phpstan-type PromotionPercentOffMethodInput array{
 *   allocation?: 'each'|'across', // How the effect is applied across the matched items or charges. each applies the effect to every matched item independently: a fixed amount_off is charged per item (10 USD off 3 items discounts 30 USD, each capped at the item price), and a percent_off is taken from each item. across applies the effect once to the matched set as a whole: a fixed amount_off is the whole amount one time (10 USD off the group total, not prorated per item), and a percent_off is taken from the combined subtotal. For percent_off the two produce the same total and differ only in how the discount is attributed to individual line items; for amount_off they differ by the number of matched items, so set it deliberately. Defaults to each for line_item and service_charge promotions and across for order promotions. max_discounted_quantity requires each.
 *   calculation_basis?: 'subtotal_pre_tax'|'subtotal_post_tax', // What a merchandise discount is calculated from. Omitted means `subtotal_pre_tax`. Not used by service_charge promotions; sending it there returns `400 INVALID_REQUEST`.
 *   discounted_item_rules?: PromotionRuleGroupInput, // Which line items receive the discount. Required for service_charge promotions, and for line_item promotions whose eligibility_rules include any non-line-item condition (for example order.subtotal or a customer condition). It is optional only when eligibility_rules consist entirely of line_item.* conditions (plus matched_items.subtotal), in which case the matched items are used as the target. Omitting it otherwise returns `400 INVALID_REQUEST` with `param` naming this field.
 *   max_discounted_quantity?: int, // Maximum number of matched units that receive the discount. Only valid when type is percent_off, and requires allocation each. Sending it with amount_off or buy_x_get_y returns `400 INVALID_REQUEST` naming this field. Whole-number quantity; fractional quantities are not supported. Flint discounts the first matched units in line-item order (the order items were added), not the cheapest.
 *   percent_off: int|float, // Percentage to discount, from 1 to 100.
 *   recurrence?: PromotionRecurrenceInput, // Optional recurrence for subscription payments: once applies to the first charged payment, repeating applies for period_count charged payments, and forever applies to every payment. One-time orders apply the promotion once.
 *   type: 'percent_off', // Selects the percent_off discount effect and its allowed fields.
 * }
 * @phpstan-type PromotionAmountOffMethodInput array{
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
 *   recurrence?: PromotionRecurrenceInput, // Optional recurrence for subscription payments: once applies to the first charged payment, repeating applies for period_count charged payments, and forever applies to every payment. One-time orders apply the promotion once.
 *   type: 'amount_off', // Selects the amount_off discount effect and its allowed fields.
 * }
 * @phpstan-type PromotionBuyXGetYMethodInput array{
 *   allocation?: 'each'|'across', // How the effect is applied across the matched items or charges. each applies the effect to every matched item independently: a fixed amount_off is charged per item (10 USD off 3 items discounts 30 USD, each capped at the item price), and a percent_off is taken from each item. across applies the effect once to the matched set as a whole: a fixed amount_off is the whole amount one time (10 USD off the group total, not prorated per item), and a percent_off is taken from the combined subtotal. For percent_off the two produce the same total and differ only in how the discount is attributed to individual line items; for amount_off they differ by the number of matched items, so set it deliberately. Defaults to each for line_item and service_charge promotions and across for order promotions. max_discounted_quantity requires each.
 *   buy_min_quantity: int, // Number of qualifying units needed for one application of a buy_x_get_y promotion. Whole-number quantity; fractional quantities are not supported.
 *   calculation_basis?: 'subtotal_pre_tax'|'subtotal_post_tax', // What a merchandise discount is calculated from. Omitted means `subtotal_pre_tax`. Not used by service_charge promotions; sending it there returns `400 INVALID_REQUEST`.
 *   discounted_item_rules: PromotionRuleGroupInput, // Which line items receive the discount. Required for service_charge promotions, and for line_item promotions whose eligibility_rules include any non-line-item condition (for example order.subtotal or a customer condition). It is optional only when eligibility_rules consist entirely of line_item.* conditions (plus matched_items.subtotal), in which case the matched items are used as the target. Omitting it otherwise returns `400 INVALID_REQUEST` with `param` naming this field.
 *   get_percent_off: int|float, // Percentage to discount from reward items, from 1 to 100. Use 100 to make the reward items free.
 *   get_quantity: int, // Maximum number of reward units discounted per application of a buy_x_get_y promotion. Whole-number quantity; fractional quantities are not supported.
 *   max_applications_per_order?: int, // Maximum number of times the buy_x_get_y promotion can apply to one order. Omit for no limit beyond the qualifying and reward quantities.
 *   qualifying_item_rules: PromotionRuleGroupInput, // Rules that identify the items counted toward buy_min_quantity for a buy_x_get_y promotion.
 *   recurrence?: PromotionRecurrenceInput, // Optional recurrence for subscription payments: once applies to the first charged payment, repeating applies for period_count charged payments, and forever applies to every payment. One-time orders apply the promotion once.
 *   reward_selection?: 'cheapest'|'highest_price'|'first_added', // Which matching reward items receive the discount: the cheapest, the highest priced, or those added first to the order. Defaults to cheapest.
 *   type: 'buy_x_get_y', // Selects the buy_x_get_y discount effect and its allowed fields.
 * }
 * @phpstan-type PromotionApplicationMethodInput PromotionPercentOffMethodInput|PromotionAmountOffMethodInput|PromotionBuyXGetYMethodInput
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type PromotionCodeInput array{
 *   code: string, // Code a buyer enters to redeem the promotion.
 *   customer_id?: string|null, // Only this identified customer can redeem the code. The customer must belong to the same merchant and environment. A checkout may use its merchant-named or email-verified customer; a typed email does not identify a customer. Omit or send null to create an unbound code.
 *   expires_at?: string|\DateTimeInterface, // When the code stops being redeemable, as an absolute RFC3339 timestamp. Omit for no expiry.
 *   max_uses?: int, // Maximum number of times this code can be redeemed. Omit for no redemption limit.
 *   metadata?: MetadataInput, // Key-value data you attach to the promotion code.
 *   status?: 'active'|'inactive', // Lifecycle status. Defaults to active; send inactive to create a code that cannot be redeemed.
 *   timezone?: string, // IANA zone the code's times were entered in, used for display. expires_at is an absolute timestamp, so this does not change when the code expires.
 * }
 * @phpstan-type PromotionCombinesWithInput array{
 *   line_item?: bool, // Allow line item promotions, subject to the evaluation order on Promotion.
 *   order?: bool, // Allow order promotions, subject to the evaluation order on Promotion.
 *   service_charge?: bool, // Allow service charge promotions, subject to the evaluation order on Promotion.
 * }
 * @phpstan-type PromotionExclusivityInput array{
 *   group: string, // Exact, case-sensitive group name, 1 to 100 characters after trimming.
 *   priority?: int, // Higher priority wins. Equal priorities favor the larger standalone discount, then the earlier created_at, then the lower promotion_id.
 * }
 * @phpstan-type PromotionScheduleRequestInput array{
 *   ends_at?: string|\DateTimeInterface, // Time after which the promotion can no longer apply, as an absolute RFC3339 timestamp. Omitted when it has no end time.
 *   starts_at?: string|\DateTimeInterface, // Earliest time the promotion can apply, as an absolute RFC3339 timestamp. Omitted when it has no start time.
 *   timezone?: string, // IANA zone the schedule was entered in, used for display. starts_at and ends_at are absolute timestamps, so this does not change when the promotion starts or ends.
 * }
 * @phpstan-type CreatePromotionRequest array{
 *   application_method: PromotionApplicationMethodInput, // Discount effect and how it applies to eligible items or charges.
 *   codes?: list<PromotionCodeInput>, // Codes to create with a code-gated promotion, at most 100. The create response returns them in `codes`. Add more later with `POST /v1/promotion-codes`, and manage each code through the `/v1/promotion-codes/{promotion_code_id}` routes.
 *   combines_with?: PromotionCombinesWithInput, // Which discount classes this promotion can combine with. Omitted classes default to true.
 *   description?: string, // Optional description of the promotion for your own records.
 *   discount_class?: 'order'|'line_item'|'service_charge', // Defaults to order when omitted.
 *   display_name?: string, // Buyer-facing promotion name shown in checkout and order discount surfaces. Defaults to name when omitted.
 *   eligibility_rules?: PromotionRuleGroupInput, // Conditions an order must satisfy for the promotion to apply. Omit to create a promotion with no eligibility conditions.
 *   exclusivity?: PromotionExclusivityInput, // Optional group and priority used to choose one promotion from competing promotions in the same group. See Promotion for the evaluation order.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   max_uses?: int, // Maximum number of redemptions across all codes and automatic applications. Omit for no redemption limit.
 *   max_uses_per_customer?: int|null, // Maximum reserved and redeemed uses per identified customer across every code and automatic or ID-based application. Checked atomically when payment starts. Failed, canceled, or expired attempts release their reservation; refunds do not restore uses. Counts only within the same merchant and environment; live and test mode are separate. Without an identified customer, returns 409 PROMOTION_DECLINED with reason customer_required. Omit or send null for no per-customer limit.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name: string, // Internal promotion name for dashboards, searching, and reporting. This is not intended for buyer-facing checkout or receipt copy. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   redemption_type?: 'automatic'|'code', // Whether the promotion applies automatically when its rules match or requires a promotion code.
 *   schedule?: PromotionScheduleRequestInput, // Optional start and end times that limit when the promotion can apply.
 *   status?: 'active'|'inactive', // Lifecycle status. Defaults to active; send inactive to create a promotion that is switched off.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Optional resource version last read by the caller.
 * }
 * @phpstan-type PromotionApplicationMethodPatch array{
 *   allocation?: 'each'|'across', // How the effect is allocated. Omitted allocation keeps its stored value; it defaults by discount_class only when no allocation is stored. Changing discount_class does not reset allocation.
 *   amount_off_money?: array{
 *   amount: int, // Positive amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }, // Positive fixed discount in the primary currency. allocation determines whether it applies to each matched item or once across the matched set.
 *   buy_min_quantity?: int, // Number of qualifying units needed for one application of a buy_x_get_y promotion. Whole-number quantity; fractional quantities are not supported.
 *   calculation_basis?: 'subtotal_pre_tax'|'subtotal_post_tax'|null|null, // What a merchandise discount is calculated from. Omitted means `subtotal_pre_tax`. Not used by service_charge promotions; sending it there returns `400 INVALID_REQUEST`. Send null to clear it.
 *   currency_options?: array<string, array{
 *   amount: int, // Positive amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }>|null, // Alternative positive fixed discounts, keyed by currency code. Each Money currency must match its key.
 *   discounted_item_rules?: PromotionRuleGroupInput|null, // Which line items receive the discount. Required for service_charge promotions, and for line_item promotions whose eligibility_rules include any non-line-item condition (for example order.subtotal or a customer condition). It is optional only when eligibility_rules consist entirely of line_item.* conditions (plus matched_items.subtotal), in which case the matched items are used as the target. Omitting it otherwise returns `400 INVALID_REQUEST` with `param` naming this field.
 *   get_percent_off?: int|float, // Percentage to discount from reward items, from 1 to 100. Use 100 to make the reward items free.
 *   get_quantity?: int, // Maximum number of reward units discounted per application of a buy_x_get_y promotion. Whole-number quantity; fractional quantities are not supported.
 *   max_applications_per_order?: int|null, // Maximum number of times the buy_x_get_y promotion can apply to one order. Omit for no limit beyond the qualifying and reward quantities.
 *   max_discounted_quantity?: int|null, // Maximum matched units discounted, valid only for percent_off with allocation each. null clears the limit. Fields belonging to another effect return INVALID_REQUEST; send type to change effects.
 *   percent_off?: int|float, // Percentage to discount, from 1 to 100.
 *   qualifying_item_rules?: PromotionRuleGroupInput, // Rules that identify the items counted toward buy_min_quantity for a buy_x_get_y promotion.
 *   recurrence?: PromotionRecurrenceInput|null, // Optional recurrence for subscription payments: once applies to the first charged payment, repeating applies for period_count charged payments, and forever applies to every payment. One-time orders apply the promotion once.
 *   reward_selection?: 'cheapest'|'highest_price'|'first_added', // Which matching reward items receive the discount: the cheapest, the highest priced, or those added first to the order. Defaults to cheapest.
 *   type?: 'percent_off'|'amount_off'|'buy_x_get_y', // Discount effect: a percentage, a fixed amount, or a discount on reward items after qualifying purchases.
 * }
 * @phpstan-type PromotionCombinesWithPatch array{
 *   line_item?: bool, // Allow line item promotions, subject to the evaluation order on Promotion.
 *   order?: bool, // Allow order promotions, subject to the evaluation order on Promotion.
 *   service_charge?: bool, // Allow service charge promotions, subject to the evaluation order on Promotion.
 * }
 * @phpstan-type PromotionExclusivityPatch array{
 *   group?: string, // Exact, case-sensitive group name, 1 to 100 characters after trimming.
 *   priority?: int, // Higher priority wins. Equal priorities favor the larger standalone discount, then the earlier created_at, then the lower promotion_id.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type PromotionSchedulePatch array{
 *   ends_at?: string|\DateTimeInterface|null, // Time after which the promotion can no longer apply, as an absolute RFC3339 timestamp. Omission keeps the stored value; null clears it.
 *   starts_at?: string|\DateTimeInterface|null, // Earliest time the promotion can apply, as an absolute RFC3339 timestamp. Omission keeps the stored value; null clears it.
 *   timezone?: string|null, // IANA zone the schedule was entered in, used for display. starts_at and ends_at are absolute timestamps, so this does not change when the promotion starts or ends. Send null to clear it.
 * }
 * @phpstan-type UpdatePromotionRequest array{
 *   application_method?: PromotionApplicationMethodPatch, // Fields of the discount effect to change. Omitted fields keep their stored values.
 *   combines_with?: PromotionCombinesWithPatch, // Send only the classes to change. Omitted classes keep their current value. null, an empty object, and null classes are invalid.
 *   description?: string|null, // Description of the promotion for your own records. Send null to clear it.
 *   discount_class?: 'order'|'line_item'|'service_charge', // Promotion discount class.
 *   display_name?: string, // Buyer-facing promotion name shown in checkout and order discount surfaces.
 *   eligibility_rules?: PromotionRuleGroupInput|null, // Replaces the promotion's eligibility conditions. Send null to remove all eligibility conditions.
 *   exclusivity?: PromotionExclusivityPatch|null, // Fields of the exclusivity group and priority to change. Send null to remove the promotion from its exclusivity group.
 *   expected_version?: int, // Resource version last read by the caller. Required when application_method or eligibility_rules is present, including an empty collection or a supported null clear. Optional for scalar updates.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   max_uses?: int|null, // Maximum number of redemptions across all codes and automatic applications. Send null to remove the redemption limit.
 *   max_uses_per_customer?: int|null, // Maximum reserved and redeemed uses per identified customer across every code and automatic or ID-based application. Checked atomically when payment starts. Failed, canceled, or expired attempts release their reservation; refunds do not restore uses. Counts only within the same merchant and environment; live and test mode are separate. Without an identified customer, returns 409 PROMOTION_DECLINED with reason customer_required. Omit to keep the current limit; send null to remove it.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name?: string, // Internal promotion name for dashboards, searching, and reporting. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   schedule?: PromotionSchedulePatch|null, // Fields of the promotion schedule to change. Send null to remove the schedule.
 *   status?: 'active'|'inactive', // Lifecycle status to set: active or inactive. Archived promotions cannot be updated.
 * }
 */
final class Promotions extends \Flint\Core\Service
{
    /**
     * List promotions
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\Promotion>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/promotions', [], $params, null);
    }

    /**
     * Create promotion
     *
     * @param CreatePromotionRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Promotion
    {
        return $this->api->call('POST /v1/promotions', [], $params, $idempotencyKey);
    }

    /**
     * Delete promotion
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $promotionId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\Promotion
    {
        return $this->api->call('DELETE /v1/promotions/{promotion_id}', [$promotionId], $params, $idempotencyKey);
    }

    /**
     * Get promotion
     *
     * @throws \Flint\FlintException
     */
    public function get(string $promotionId): \Flint\Model\Promotion
    {
        return $this->api->call('GET /v1/promotions/{promotion_id}', [$promotionId], null, null);
    }

    /**
     * Update promotion
     *
     * @param UpdatePromotionRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $promotionId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\Promotion
    {
        return $this->api->call('PATCH /v1/promotions/{promotion_id}', [$promotionId], $params, $idempotencyKey);
    }
}

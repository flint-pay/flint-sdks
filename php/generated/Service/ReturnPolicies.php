<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   query?: string, // Search by return_policy_id, name, or external_reference_id. Limited to 255 bytes after trimming surrounding whitespace. A blank query is ignored.
 *   status?: list<'active'|'inactive'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   expand?: list<'current_revision'>, // Include related objects in the response. Supported expansions: current_revision. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type ReturnRestockingFeePolicyInput array{
 *   calculation_type: 'flat'|'percent', // How the fee is worked out.
 *   flat_money?: Money, // Fixed fee proposed for each line, whatever the quantity.
 *   percent?: int|float, // Percentage points of the returned units' subtotal, from 1 through 100 with at most four decimal places on every revision. `10` means 10%.
 * }
 * @phpstan-type ReturnShippingPolicyInput array{
 *   payer: 'merchant'|'buyer', // Who pays for shipping the goods back. This states your policy and charges nothing.
 * }
 * @phpstan-type ReturnWindowInput array{
 *   duration_seconds: int, // Length of the window in seconds, above 0 and at most 158,112,000 (1,830 days).
 *   starts_at_event: 'fulfilled'|'delivered'|'picked_up'|'service_completed', // The fulfillment event the window counts from.
 * }
 * @phpstan-type ReturnPolicyScopeAllInput array{
 *   category_handles?: list<string>, // Handles of catalog categories. An item matches when any of its categories is listed. Up to 100 values.
 *   channel_types?: list<'checkout'|'payment_link'|'shop'|'virtual_terminal'|'api'|'subscription'>, // Order origins the policy covers: `checkout`, `payment_link`, `shop`, `virtual_terminal`, `api`, or `subscription`. Up to 100 values.
 *   location_ids?: list<string>, // IDs of the Locations the item was fulfilled from. Up to 100 values.
 *   match_type: 'all', // all covers every item and requires every selector to be empty. include covers only what the selectors name and requires at least one nonempty selector.
 *   product_ids?: list<string>, // IDs of the products the policy covers. Up to 100 values.
 *   variant_ids?: list<string>, // IDs of the variants the policy covers. Up to 100 values.
 * }
 * @phpstan-type ReturnPolicyScopeIncludeInput array{
 *   category_handles?: list<string>, // Handles of catalog categories. An item matches when any of its categories is listed. Up to 100 values.
 *   channel_types?: list<'checkout'|'payment_link'|'shop'|'virtual_terminal'|'api'|'subscription'>, // Order origins the policy covers: `checkout`, `payment_link`, `shop`, `virtual_terminal`, `api`, or `subscription`. Up to 100 values.
 *   location_ids?: list<string>, // IDs of the Locations the item was fulfilled from. Up to 100 values.
 *   match_type: 'include', // all covers every item and requires every selector to be empty. include covers only what the selectors name and requires at least one nonempty selector.
 *   product_ids?: list<string>, // IDs of the products the policy covers. Up to 100 values.
 *   variant_ids?: list<string>, // IDs of the variants the policy covers. Up to 100 values.
 * }
 * @phpstan-type ReturnPolicyScopeInput ReturnPolicyScopeAllInput|ReturnPolicyScopeIncludeInput
 * @phpstan-type ReturnPolicyRevisionInputIneligible array{
 *   approval_mode?: 'automatic'|'manual', // Whether Flint approves eligible lines automatically or waits for merchant review. Required for `eligible` and `review_required`. If omitted on an `ineligible` revision, Flint stores `manual`.
 *   automatic_resolution_type?: 'refund'|'store_credit'|'no_monetary_action', // Outcome Flint creates and confirms itself when `resolution_selection_mode` is `policy_default`. Must be one of `allowed_resolution_types`.
 *   eligibility_result: 'ineligible', // Whether merchandise matching this scope may be returned. An ineligible revision commits no resolution behavior: allowed_resolution_types, resolution_mode, release_timing, and completion_mode must all be omitted. Eligible and review_required revisions require allowed_resolution_types, resolution_mode, and completion_mode.
 *   ineligibility_reason: 'final_sale'|'product_excluded'|'category_excluded'|'market_restricted'|'channel_restricted'|'outside_return_window'|'other', // Why the policy refuses returns. Set only when `eligibility_result` is `ineligible`.
 *   is_inspection_required?: bool, // Whether returned merchandise must be inspected. Leave out when no merchandise has to come back.
 *   is_merchandise_return_required?: bool, // Whether the buyer has to send the merchandise back. Required for `eligible` and `review_required`. On an `ineligible` revision, omit this field or set it to `false`.
 *   priority: int, // Which policy wins when several cover an item: the highest priority applies. Zero or higher.
 *   receipt_disposition_mode?: 'automatic'|'manual', // Controls verified merchandise after receipt. automatic creates a disposition at the receiving location with reason inspection_result: sellable without inspection; after an accepted inspection, new and unopened map to sellable, opened, used, incomplete, and undetermined map to quality_control, and damaged and defective map to damaged. Successful tracked dispositions also create an inventory receipt and movement. Untracked merchandise has no inventory effect. If the inventory item is unmapped, the observation is recorded and the generated disposition is failed with failure_code inventory_item_unmapped. Cancel it or create a replacement; retry is unavailable. manual leaves inventory unchanged until an explicit disposition succeeds. When omitted, the value defaults to automatic.
 *   resolution_selection_mode?: 'policy_default'|'buyer_requested', // Who picks an automatic outcome.
 *   restocking_fee?: ReturnRestockingFeePolicyInput, // Fee proposed for each eligible line. Omitted when no fee was supplied. On an ineligible revision, the fee is stored but ignored; its percent must still be from 1 through 100 with at most four decimal places.
 *   return_shipping?: ReturnShippingPolicyInput, // Who pays for shipping the goods back.
 *   return_window?: ReturnWindowInput, // How long after its starting event a line can be returned. Leave out for no deadline.
 *   scope: ReturnPolicyScopeInput, // Which items the policy covers.
 * }
 * @phpstan-type ReturnPolicyRevisionInputReturnable array{
 *   allowed_resolution_types: list<'refund'|'exchange'|'replacement'|'no_monetary_action'|'store_credit'>, // Resolution types a request can use under this policy. A value can't repeat.
 *   approval_mode: 'automatic'|'manual', // Whether Flint approves eligible lines automatically or waits for merchant review. Required for `eligible` and `review_required`. If omitted on an `ineligible` revision, Flint stores `manual`.
 *   automatic_resolution_type?: 'refund'|'store_credit'|'no_monetary_action', // Outcome Flint creates and confirms itself when `resolution_selection_mode` is `policy_default`. Must be one of `allowed_resolution_types`.
 *   completion_mode: 'manual'|'automatic', // Whether Flint completes a Return judged under this policy when its last completion blocker clears (`automatic`) or waits for you (`manual`).
 *   eligibility_result: 'eligible'|'review_required', // Whether merchandise matching this scope may be returned. An ineligible revision commits no resolution behavior: allowed_resolution_types, resolution_mode, release_timing, and completion_mode must all be omitted. Eligible and review_required revisions require allowed_resolution_types, resolution_mode, and completion_mode.
 *   is_inspection_required?: bool, // Whether returned merchandise must be inspected. Leave out when no merchandise has to come back.
 *   is_merchandise_return_required: bool, // Whether the buyer has to send the merchandise back. Required for `eligible` and `review_required`. On an `ineligible` revision, omit this field or set it to `false`.
 *   priority: int, // Which policy wins when several cover an item: the highest priority applies. Zero or higher.
 *   receipt_disposition_mode?: 'automatic'|'manual', // Controls verified merchandise after receipt. automatic creates a disposition at the receiving location with reason inspection_result: sellable without inspection; after an accepted inspection, new and unopened map to sellable, opened, used, incomplete, and undetermined map to quality_control, and damaged and defective map to damaged. Successful tracked dispositions also create an inventory receipt and movement. Untracked merchandise has no inventory effect. If the inventory item is unmapped, the observation is recorded and the generated disposition is failed with failure_code inventory_item_unmapped. Cancel it or create a replacement; retry is unavailable. manual leaves inventory unchanged until an explicit disposition succeeds. When omitted, the value defaults to automatic.
 *   receiving_location_id?: string, // ID of the Location buyers send merchandise to. Required on `eligible` and `review_required` revisions when `is_merchandise_return_required` is `true`. Omit on an `ineligible` revision. A Location sent with a revision must exist. When the policy is active, that Location must also be active and have a postal address.
 *   release_timing?: 'after_approval'|'after_handoff'|'after_receipt'|'after_inspection'|'manual', // Required whenever allowed_resolution_types contains refund or store_credit. For other types, an omitted timing defaults to after_inspection when merchandise and inspection are required, after_receipt when merchandise is required without inspection, or after_approval when merchandise is not required. after_handoff and after_receipt require is_merchandise_return_required, and after_inspection also requires is_inspection_required. Applies to every resolution type, including exchanges and replacements. manual is held until a merchant calls POST /v1/return-resolutions/{id}/release.
 *   resolution_mode: 'automatic'|'manual', // Whether Flint creates the buyer's outcome itself (`automatic`) or leaves it to you (`manual`).
 *   resolution_selection_mode?: 'policy_default'|'buyer_requested', // Who picks an automatic outcome.
 *   restocking_fee?: ReturnRestockingFeePolicyInput, // Fee proposed for each eligible line. Omitted when no fee was supplied. On an ineligible revision, the fee is stored but ignored; its percent must still be from 1 through 100 with at most four decimal places.
 *   return_shipping?: ReturnShippingPolicyInput, // Who pays for shipping the goods back.
 *   return_window?: ReturnWindowInput, // How long after its starting event a line can be returned. Leave out for no deadline.
 *   scope: ReturnPolicyScopeInput, // Which items the policy covers.
 * }
 * @phpstan-type ReturnPolicyRevisionInput ReturnPolicyRevisionInputIneligible|ReturnPolicyRevisionInputReturnable
 * @phpstan-type CreateReturnPolicyRequest array{
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name: string, // Name of the policy, limited to 1 through 255 bytes after trimming surrounding whitespace. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   revision: ReturnPolicyRevisionInput, // The revision with the complete rules. A field you leave out doesn't carry over from the previous revision.
 *   status?: 'active'|'inactive', // Whether the policy applies to new Returns. Defaults to inactive. Creating an active policy checks for overlapping active policies and a usable receiving location, just like activation through PATCH.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Optional. The policy's current version. If it changed, the archive fails with 409 VERSION_CONFLICT and nothing changes.
 * }
 * @phpstan-type GetParams array{
 *   expand?: list<'current_revision'>, // Include related objects in the response. Supported expansions: current_revision. Expanded relationships are returned only when explicitly requested and authorized. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateReturnPolicyRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name?: string, // Name of the policy, limited to 1 through 255 bytes after trimming surrounding whitespace. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   status?: 'active'|'inactive', // Set `active` to evaluate the policy or `inactive` to stop.
 * }
 * @phpstan-type ListRevisionsParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type PublishReturnPolicyRevisionRequest array{
 *   expected_return_policy_version: int, // Required current version of the Return policy. A stale value returns VERSION_CONFLICT. Publishing increments the policy version.
 *   revision: ReturnPolicyRevisionInput, // The revision with the complete rules. A field you leave out doesn't carry over from the previous revision.
 * }
 */
final class ReturnPolicies extends \Flint\Core\Service
{
    /**
     * List return policies
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\ReturnPolicy>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/return-policies', [], $params, null);
    }

    /**
     * Create return policy
     *
     * @param CreateReturnPolicyRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ReturnPolicy
    {
        return $this->api->call('POST /v1/return-policies', [], $params, $idempotencyKey);
    }

    /**
     * Archive return policy
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $returnPolicyId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\ReturnPolicy
    {
        return $this->api->call('DELETE /v1/return-policies/{return_policy_id}', [$returnPolicyId], $params, $idempotencyKey);
    }

    /**
     * Get return policy
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $returnPolicyId, #[\SensitiveParameter] array $params = []): \Flint\Model\ReturnPolicy
    {
        return $this->api->call('GET /v1/return-policies/{return_policy_id}', [$returnPolicyId], $params, null);
    }

    /**
     * Update return policy
     *
     * @param UpdateReturnPolicyRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $returnPolicyId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ReturnPolicy
    {
        return $this->api->call('PATCH /v1/return-policies/{return_policy_id}', [$returnPolicyId], $params, $idempotencyKey);
    }

    /**
     * List return policy revisions
     *
     * @param ListRevisionsParams $params
     * @return \Flint\Page<\Flint\Model\ReturnPolicyRevision>
     * @throws \Flint\FlintException
     */
    public function listRevisions(string $returnPolicyId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/return-policies/{return_policy_id}/revisions', [$returnPolicyId], $params, null);
    }

    /**
     * Publish return policy revision
     *
     * @param PublishReturnPolicyRevisionRequest $params
     * @throws \Flint\FlintException
     */
    public function createRevision(string $returnPolicyId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ReturnPolicy
    {
        return $this->api->call('POST /v1/return-policies/{return_policy_id}/revisions', [$returnPolicyId], $params, $idempotencyKey);
    }

    /**
     * Get return policy revision
     *
     * @throws \Flint\FlintException
     */
    public function getRevision(string $returnPolicyId, string $returnPolicyRevisionId): \Flint\Model\ReturnPolicyRevision
    {
        return $this->api->call('GET /v1/return-policies/{return_policy_id}/revisions/{return_policy_revision_id}', [$returnPolicyId, $returnPolicyRevisionId], null, null);
    }
}

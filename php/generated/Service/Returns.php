<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   customer_id?: string, // Filter by customer id.
 *   decision_status?: list<'pending'|'approved'|'partially_approved'|'declined'>, // Filter by decision status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   idempotency_key?: string, // Filter by the original Idempotency-Key, after trimming surrounding whitespace. Matching is exact and case-sensitive. Returns only resources created in your caller namespace, plus resources created before caller scoping under the original key. Returns current authorized resources, not the recorded response. A pending resource does not prove that the operation succeeded, and an empty list does not prove that it had no effect. A match can show `idempotency_key: null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown.
 *   merchandise_status?: list<'not_required'|'awaiting_handoff'|'in_transit'|'partially_received'|'inspection_required'|'partially_inspected'|'inspection_review_required'|'disposition_required'|'resolved'|'exception'>, // Filter by merchandise status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   order_id?: string, // Filter by order id.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   query?: string, // Search by return ID, return number, external reference ID, the order's number, or the buyer's email.
 *   receiving_location_id?: string, // Filter by receiving location id.
 *   resolution_status?: list<'not_selected'|'pending'|'partially_completed'|'requires_action'|'completed'|'failed'>, // Filter by resolution status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   resolution_type?: list<'refund'|'exchange'|'replacement'|'store_credit'|'no_monetary_action'|'correction'>, // Filter by resolution type. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   return_number?: string, // Filter by return number.
 *   return_reason_id?: string, // Filter by return reason id.
 *   sort_by?: 'created_at', // Field to sort by. Defaults to created_at; ties are broken by return_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   status?: list<'requested'|'open'|'completed'|'declined'|'canceled'>, // Filter by status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 *   work_type?: list<'decision'|'handoff'|'receipt'|'inspection'|'disposition'|'resolution'|'exception'>, // Filter by work type. Matches only returns that are still requested or open. The resolution filter excludes a return with unfinished resolutions when every approved, uncanceled unit is allocated and each unfinished resolution is confirmed and can proceed after handoff, receipt, or inspection alone. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   expand?: list<'customer'|'order'>, // Include related objects in the response. Supported expansions: customer, order. Include the requested related resources using scoped batch reads for this page. Each relationship requires its existing target read scopes. Expansion changes the representation without changing pagination tokens. Limits: at most 10 unique expand paths per request.
 * }
 * @phpstan-type ReturnLineItemInput array{
 *   buyer_note?: string, // Note about this line. Some return reasons require one. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   fulfillment_id?: string, // ID of the fulfillment the units were delivered in.
 *   order_line_item_id: string, // ID of the order line item being returned.
 *   requested_quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   requested_resolution_type?: 'refund'|'exchange'|'replacement'|'no_monetary_action'|'store_credit', // Outcome requested for this line. Eligibility checks it against the policy's allowed resolution types.
 *   requested_variant_id?: string, // ID of one variant of the same product. Set only for an exchange request.
 *   return_reason_id: string, // ID of the return reason for this line. The reason must be active.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type CreateReturnRequest array{
 *   expected_return_ids?: list<string>, // The complete set of Return IDs you reviewed from every page of GET /v1/returns filtered by order_id, including canceled and declined Returns. Send [] if the list is empty. IDs can appear in any order. If the list has more than 100 Returns, omit the field to skip the check. If the set differs, Flint returns 409 VERSION_CONFLICT before creating a Return.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   line_items: list<ReturnLineItemInput>, // The lines to check or return, each naming an order line item.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   order_id: string, // ID of the Order to return items from.
 * }
 * @phpstan-type GetParams array{
 *   expand?: list<'customer'|'line_items.fulfillment'|'line_items.return_reason'|'order'|'return_dispositions'|'return_inspections'|'return_receipts'|'return_resolutions'|'shipments'>, // Include related objects in the response. Supported expansions: customer, line_items.fulfillment, line_items.return_reason, order, return_dispositions, return_inspections, return_receipts, return_resolutions, shipments. Expanded relationships are returned only when explicitly requested and authorized. Limits: at most 10 unique expand paths per request. To-many expansions are capped per path: at 100 related objects for return_dispositions, return_inspections, return_receipts, return_resolutions, and shipments; at 20 for line_items.fulfillment and line_items.return_reason.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateReturnRequest array{
 *   expected_version?: int, // Optional version of the Return. A stale value returns VERSION_CONFLICT with the current Return version.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Send null to clear it.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 * }
 * @phpstan-type CreateAccessLinkParams array{
 * }
 * @phpstan-type ListActivitiesParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 * }
 * @phpstan-type CancelReturnRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   reason: 'buyer_request'|'merchant_request'|'duplicate'|'expired'|'created_in_error'|'other', // Why it is being canceled.
 *   reason_message?: string, // Optional detail about `reason`, kept with the record.
 * }
 * @phpstan-type CompleteReturnRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   reason?: 'manual_completion'|'exception_waived'|'other', // Why you are completing the Return by hand.
 *   reason_message?: string, // Optional detail about `reason`, kept with the record.
 * }
 * @phpstan-type ReturnLineDecision array{
 *   allowed_resolution_types?: list<'refund'|'exchange'|'replacement'|'no_monetary_action'|'store_credit'>, // Optional replacement for the entire starting list. Defaults to the buildable pinned policy proposal; otherwise refund, exchange, replacement, no_monetary_action, and store_credit in that order, independent of the original payment's refundability. The resulting list must be valid and non-empty when approved_quantity is above zero.
 *   approved_quantity: int, // Required whole-number quantity from zero through the line's requested_quantity; fractional quantities are not supported. When approved_quantity is below requested_quantity, send decline_reason; decline_reason_message is optional. Both decline fields are forbidden when all requested quantity is approved.
 *   automatic_resolution_type?: 'refund'|'store_credit'|'no_monetary_action'|null|null, // Optional refund, store_credit, or no_monetary_action that Flint creates and confirms automatically. Omit to keep the policy proposal's value, or the absent value from no-policy defaults. Send null to resolve the line manually; clearing a policy proposal's automatic value requires override_reason. Must be in the resulting allowed_resolution_types. Exchange and replacement cannot be automated. An unavailable automatic refund or store credit fails with 409 ACTION_NOT_ALLOWED and reason refund_unavailable or store_credit_unavailable.
 *   decline_reason?: 'not_eligible'|'quantity_unavailable'|'evidence_missing'|'suspected_abuse'|'merchant_discretion'|'other', // Why the line's declined quantity is declined.
 *   decline_reason_message?: string, // Optional explanation accompanying decline_reason, up to 2048 characters (Unicode code points), counted before normalization. Requires decline_reason and is forbidden when all requested quantity is approved.
 *   is_inspection_required?: bool, // Optional inspection requirement. Defaults to the buildable pinned policy proposal or false when no proposal can be built. The resulting requirement must be reachable with the merged merchandise quantity and release timing.
 *   override_reason?: 'customer_service_exception'|'policy_correction'|'risk_review'|'merchant_discretion'|'other', // Required when a decision differs from a buildable pinned policy proposal. With a pinned policy, also required whenever approved_quantity exceeds evaluated eligible_quantity, even when no proposal can be built. The release timing fill also applies to the proposal and does not count as a deviation. Otherwise optional when a pinned policy proposal cannot be built or no deviation exists. Forbidden without a pinned policy.
 *   override_reason_message?: string, // Optional explanation accompanying override_reason. Requires override_reason and is forbidden without a pinned policy.
 *   receiving_location_id?: string, // Optional receiving Location with a postal address. Defaults to the buildable pinned policy proposal or no location when no proposal can be built. Required when the resulting return_required_quantity is above zero and there is no starting location. A process receipt does not supply the decision's location.
 *   release_timing?: 'after_approval'|'after_handoff'|'after_receipt'|'after_inspection'|'manual', // Optional gate for every resolution type. Defaults to the policy proposal's timing when set. After merging supplied fields, an unset timing becomes after_inspection when return_required_quantity is above zero and inspection is required, after_receipt when return_required_quantity is above zero without inspection, or after_approval when return_required_quantity is zero. Applies to every resolution type, including exchanges and replacements. manual is held until a merchant calls POST /v1/return-resolutions/{id}/release.
 *   return_line_item_id: string, // ID of the Return line to act on.
 *   return_required_quantity?: int, // How much of the approved quantity the buyer must physically send back; fractional quantities are not supported. Set 0 for a returnless refund, where the buyer keeps the merchandise and the Return still settles the money.
 * }
 * @phpstan-type DecideReturnRequest array{
 *   completion_mode?: 'manual'|'automatic', // Omit to use the mode shared by all pinned policies that set completion_mode, or automatic when no pinned policy sets one. Conflicting pinned policy modes return 400 naming completion_mode only when completion_mode is omitted. An explicit manual or automatic value is used as sent.
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   line_items: list<ReturnLineDecision>, // One decision for each line.
 * }
 * @phpstan-type ListLineItemsParams array{
 *   fulfillment_id?: string, // Filter by fulfillment id.
 *   merchandise_status?: list<'not_required'|'awaiting_handoff'|'in_transit'|'partially_received'|'inspection_required'|'partially_inspected'|'inspection_review_required'|'disposition_required'|'resolved'|'exception'>, // Filter by merchandise status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   order_line_item_id?: string, // Filter by order line item id.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   resolution_status?: list<'not_selected'|'pending'|'requires_action'|'completed'|'failed'>, // Filter by resolution status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   return_reason_id?: string, // Filter by return reason id.
 *   status?: list<'requested'|'open'|'completed'|'declined'|'canceled'>, // Filter by status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type AddReturnLineItemRequest array{
 *   expected_return_version?: int, // Return version from the last read. A stale value returns VERSION_CONFLICT without adding the line.
 *   line_item: ReturnLineItemInput, // The line to add.
 * }
 * @phpstan-type DeleteLineItemParams array{
 *   expected_version?: int, // Optional version of the parent Return. Supply exactly once. A stale value returns VERSION_CONFLICT with the current Return version.
 * }
 * @phpstan-type UpdateReturnLineItemRequest array{
 *   buyer_note?: string|null, // Send null to clear it. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   requested_quantity?: int, // Whole-number quantity; fractional quantities are not supported.
 *   requested_resolution_type?: 'refund'|'exchange'|'replacement'|'no_monetary_action'|null|null, // Send null to clear it.
 *   requested_variant_id?: string|null, // ID of one variant of the same product for an exchange. Omit to preserve it or send null to clear it. Clear the variant when changing the requested outcome away from exchange.
 *   return_reason_id?: string, // ID of the return reason for this line. The reason must be active.
 * }
 * @phpstan-type CancelReturnLineItemRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   handback_quantity?: int, // How many of the canceled units the buyer no longer has to send back, as a whole number; fractional quantities are not supported. Lowers return_required_quantity. Omit it to lower it only as far as the canceled quantity requires.
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   reason: 'buyer_request'|'merchant_request'|'expired'|'created_in_error'|'other', // Why it is being canceled.
 *   reason_message?: string, // Optional detail about `reason`, kept with the record.
 * }
 * @phpstan-type WaiveReturnLineInspectionRequest array{
 *   expected_version?: int, // Optional. The Return's current version, not the line's; a stale value returns 409 VERSION_CONFLICT.
 *   reason: 'policy_override'|'trusted_in_store_handoff'|'merchant_review'|'other', // Why inspection is being waived.
 *   reason_message?: string, // Optional detail about `reason`, kept with the record.
 * }
 * @phpstan-type ReturnProcessDecision array{
 *   allowed_resolution_types?: list<'refund'|'exchange'|'replacement'|'no_monetary_action'|'store_credit'>, // Optional replacement for the entire starting list. Defaults to the buildable pinned policy proposal; otherwise refund, exchange, replacement, no_monetary_action, and store_credit in that order, independent of the original payment's refundability. The resulting list must be valid and non-empty when approved_quantity is above zero.
 *   approved_quantity: int, // Required whole-number quantity from zero through the line's requested_quantity; fractional quantities are not supported. When approved_quantity is below requested_quantity, send decline_reason; decline_reason_message is optional. Both decline fields are forbidden when all requested quantity is approved.
 *   automatic_resolution_type?: 'refund'|'store_credit'|'no_monetary_action'|null|null, // Optional refund, store_credit, or no_monetary_action that Flint creates and confirms automatically. Omit to keep the policy proposal's value, or the absent value from no-policy defaults. Send null to resolve the line manually; clearing a policy proposal's automatic value requires override_reason. Must be in the resulting allowed_resolution_types. Exchange and replacement cannot be automated. An unavailable automatic refund or store credit fails with 409 ACTION_NOT_ALLOWED and reason refund_unavailable or store_credit_unavailable.
 *   decline_reason?: 'not_eligible'|'quantity_unavailable'|'evidence_missing'|'suspected_abuse'|'merchant_discretion'|'other', // Why the line's declined quantity is declined.
 *   decline_reason_message?: string, // Optional explanation accompanying decline_reason, up to 2048 characters (Unicode code points), counted before normalization. Requires decline_reason and is forbidden when all requested quantity is approved.
 *   is_inspection_required?: bool, // Optional inspection requirement. Defaults to the buildable pinned policy proposal or false when no proposal can be built. The resulting requirement must be reachable with the merged merchandise quantity and release timing.
 *   override_reason?: 'customer_service_exception'|'policy_correction'|'risk_review'|'merchant_discretion'|'other', // Required when a decision differs from a buildable pinned policy proposal. With a pinned policy, also required whenever approved_quantity exceeds evaluated eligible_quantity, even when no proposal can be built. The release timing fill also applies to the proposal and does not count as a deviation. Otherwise optional when a pinned policy proposal cannot be built or no deviation exists. Forbidden without a pinned policy.
 *   override_reason_message?: string, // Optional explanation accompanying override_reason. Requires override_reason and is forbidden without a pinned policy.
 *   receiving_location_id?: string, // Optional receiving Location with a postal address. Defaults to the buildable pinned policy proposal or no location when no proposal can be built. Required when the resulting return_required_quantity is above zero and there is no starting location. A process receipt does not supply the decision's location.
 *   release_timing?: 'after_approval'|'after_handoff'|'after_receipt'|'after_inspection'|'manual', // Optional gate for every resolution type. Defaults to the policy proposal's timing when set. After merging supplied fields, an unset timing becomes after_inspection when return_required_quantity is above zero and inspection is required, after_receipt when return_required_quantity is above zero without inspection, or after_approval when return_required_quantity is zero. Applies to every resolution type, including exchanges and replacements. manual is held until a merchant calls POST /v1/return-resolutions/{id}/release.
 *   return_required_quantity?: int, // How much of the approved quantity the buyer must physically send back; fractional quantities are not supported. Set 0 for a returnless refund, where the buyer keeps the merchandise and the Return still settles the money.
 * }
 * @phpstan-type ReturnProcessDispositionInput array{
 *   disposition_type: 'sellable'|'quality_control'|'damaged'|'quarantined'|'repair'|'refurbish'|'liquidate'|'donate'|'discard'|'return_to_buyer'|'lost', // What happens to the received units.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   inventory_location_id?: string, // ID of the Location whose stock the disposition changes. Required for `sellable`, `quality_control`, `damaged`, `quarantined`, and `lost`; rejected for the other types.
 *   metadata?: MetadataInput, // Caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 *   occurred_at: string|\DateTimeInterface, // RFC3339 timestamp.
 *   reason: 'inspection_result'|'return_policy'|'warehouse_override'|'safety_requirement'|'other', // Why the disposition was made.
 *   reason_message?: string, // Optional detail about `reason`, kept with the record.
 * }
 * @phpstan-type ReturnProcessInspectionInput array{
 *   acceptance_status: 'accepted'|'rejected'|'review_required', // Whether the inspected units were accepted, rejected, or need a merchant's decision.
 *   condition: 'new'|'unopened'|'opened'|'used'|'damaged'|'defective'|'incomplete'|'undetermined', // `undetermined`: The item's condition could not be assessed.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   finding_codes?: list<'matches_expected_item'|'wrong_item'|'damaged'|'defective'|'used'|'missing_parts'|'empty_package'|'counterfeit_suspected'|'other'>, // What the inspection found. Up to 50 values, none repeated.
 *   inspected_at: string|\DateTimeInterface, // RFC3339 timestamp.
 *   internal_note?: string, // Note for your own team about this line. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 * }
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type ReturnResolutionAdjustmentInput array{
 *   adjustment_type: 'return_shipping_fee'|'restocking_fee'|'other_fee'|'goodwill_credit'|'price_correction'|'other', // What the fee or credit is for.
 *   applied_amount_money: Money, // Amount that counts toward the resolution. It can't exceed `assessed_amount_money`, and is zero when the adjustment is waived.
 *   assessed_amount_money: Money, // Amount the fee or credit comes to before any waiver. Same currency as `applied_amount_money`.
 *   reason: 'return_policy'|'inspection_result'|'return_shipping_cost'|'customer_service'|'manual_correction'|'other', // Why the adjustment was made.
 *   reason_message?: string, // Optional detail about `reason`, kept with the record.
 *   return_line_item_id?: string, // ID of the Return line a deduction applies to. Absent when it applies to the resolution as a whole.
 *   status?: 'applied'|'waived', // Whether the adjustment counts toward the buyer's value. A waived adjustment applies zero.
 *   value_effect: 'deduction'|'credit', // Whether the adjustment reduces or increases what the buyer receives.
 *   waiver_reason?: 'policy_override'|'merchant_review'|'customer_service'|'other', // Why the adjustment was waived.
 *   waiver_reason_message?: string, // Detail about `waiver_reason`.
 * }
 * @phpstan-type LineItemFulfillmentOriginRequestInput array{
 *   location_id?: string, // ID of the location the item ships from. Required for `fixed_location`; not accepted for other policies.
 *   origin_policy_type: 'fixed_location'|'inventory_routing'|'method_origin', // How Flint picks the location the item ships from.
 * }
 * @phpstan-type LineItemFulfillmentRequestInput array{
 *   allowed_types?: list<string>, // Fulfillment types allowed for this item. Send a non-empty unique list when `requirement` is `required`. `quote` accepts shipment, pickup, and local_delivery. `manual` accepts digital and service.
 *   combination_policy?: 'combine_when_compatible'|'separate_profile'|'separate_line_item'|'fulfill_alone', // Controls which delivery obligations can share a choice group. Required for `quote` resolution; not accepted when `requirement` is `none` or `resolution_mode` is `manual`.
 *   origin_policy?: LineItemFulfillmentOriginRequestInput, // Where the item ships from. Required for `quote` resolution; not accepted for `none` or `manual` resolution.
 *   requirement: 'none'|'required', // Whether this item needs fulfillment. `none` forbids every other fulfillment field.
 *   resolution_mode?: 'quote'|'manual', // How Flint resolves fulfillment. Required when `requirement` is `required`.
 *   splitting_policy?: 'whole_line_item'|'quantity_split_allowed', // Controls whether a line item's quantity can be split across delivery assignments. Required for `quote` resolution; not accepted when `requirement` is `none` or `resolution_mode` is `manual`.
 * }
 * @phpstan-type OrderDraftTaxJurisdictionRequestInput array{
 *   code: string, // Your stable key for the jurisdiction: 1 to 128 letters, digits, `.`, `_`, `:`, or `-`, starting with a letter or digit. Reports group tax by this code.
 *   country: string, // ISO 3166-1 alpha-2 country code.
 *   level: 'state'|'county'|'city'|'district'|'country'|'province', // The level of government that imposes the tax.
 *   name: string, // Name of the jurisdiction, up to 200 characters. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   state?: string, // Two-letter US state at every level. Elsewhere, the ISO 3166-2 suffix (1 to 3 uppercase letters or digits), required below country level and omitted at country level.
 * }
 * @phpstan-type OrderDraftTaxComponentRequestInput array{
 *   calculation_type?: 'percentage', // How the tax is figured: a percentage of the taxable amount, or a fixed amount.
 *   flat_money?: Money, // Flat tax amount. The amount and every computed order amount must not exceed 99999999 minor units ($999,999.99 USD). Flint rejects an input or calculation above this ceiling with INVALID_REQUEST and detail INVALID_VALUE at the responsible input field. Lower payment option limits can apply.
 *   jurisdiction: OrderDraftTaxJurisdictionRequestInput, // The taxing jurisdiction this component's tax is owed to.
 *   percent: int|float, // Tax rate in percentage points, from 0 to 100 with up to four decimal places: `6.5` is 6.5%. Send it with a `percentage` component; a `flat_amount` component doesn't take it.
 *   tax_type: 'sales_tax'|'use_tax'|'vat'|'gst'|'hst'|'pst'|'qst', // The kind of tax this component collects.
 *   taxability_reason?: 'reverse_charge', // Optional reverse-charge treatment. Requires percent 0 and a non-US jurisdiction.
 * }
 * @phpstan-type OrderDraftLineItemTaxCalculationRequestInput array{
 *   components: list<OrderDraftTaxComponentRequestInput>, // The tax for this line item or charge, one component per jurisdiction and tax type. Each is a `percentage` tax.
 *   price_mode: 'additive'|'inclusive', // Whether the price this tax applies to already includes the tax.
 * }
 * @phpstan-type OrderDraftLineItemTaxRequestInput array{
 *   calculation?: OrderDraftLineItemTaxCalculationRequestInput, // The tax you supply for this line item. Used when the order's tax `mode` is `external`.
 *   line_item_tax_category?: 'general'|'physical_goods'|'digital_goods'|'software'|'saas'|'services'|'professional_services'|'food'|'prepared_food'|'clothing'|'medical_goods'|'admission', // Flint line-item tax category.
 *   taxable?: bool, // Whether the line item is subject to tax.
 * }
 * @phpstan-type ReturnReplacementLineItemInputVariant array{
 *   bundle_id?: string, // ID of the bundle to send. Used when `type` is `bundle`.
 *   description?: string, // Description of the replacement item.
 *   fulfillment?: LineItemFulfillmentRequestInput, // Fulfillment requirements for custom replacement merchandise, using the same input as an order line. Required for custom lines; catalog lines use their catalog fulfillment profile.
 *   name?: string, // Name of the replacement item. Required when `type` is `custom`. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   sku?: string, // SKU of the replacement item.
 *   tax?: OrderDraftLineItemTaxRequestInput, // Tax inputs for this replacement, in the same shape as a draft order line's tax. Only merchants can supply them. Omit on a proposed line edit to keep its tax inputs. With automatic tax, custom merchandise accepts taxable (default true) and line_item_tax_category (default: the order's default category); catalog merchandise uses its catalog taxability. With external tax, send calculation; an unambiguous original calculation for matching returned merchandise at the original destination is reused when you omit it.
 *   type: 'variant', // The source of the replacement merchandise: variant, bundle, or custom.
 *   unit_price_money?: Money, // Price of one replacement unit. Required when `type` is `custom` or `pricing_basis` is `merchant_agreed_price`.
 *   variant_id: string, // ID of the variant to send. Used when `type` is `variant`.
 * }
 * @phpstan-type ReturnReplacementLineItemInputBundle array{
 *   bundle_id: string, // ID of the bundle to send. Used when `type` is `bundle`.
 *   description?: string, // Description of the replacement item.
 *   fulfillment?: LineItemFulfillmentRequestInput, // Fulfillment requirements for custom replacement merchandise, using the same input as an order line. Required for custom lines; catalog lines use their catalog fulfillment profile.
 *   name?: string, // Name of the replacement item. Required when `type` is `custom`. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   sku?: string, // SKU of the replacement item.
 *   tax?: OrderDraftLineItemTaxRequestInput, // Tax inputs for this replacement, in the same shape as a draft order line's tax. Only merchants can supply them. Omit on a proposed line edit to keep its tax inputs. With automatic tax, custom merchandise accepts taxable (default true) and line_item_tax_category (default: the order's default category); catalog merchandise uses its catalog taxability. With external tax, send calculation; an unambiguous original calculation for matching returned merchandise at the original destination is reused when you omit it.
 *   type: 'bundle', // The source of the replacement merchandise: variant, bundle, or custom.
 *   unit_price_money?: Money, // Price of one replacement unit. Required when `type` is `custom` or `pricing_basis` is `merchant_agreed_price`.
 *   variant_id?: string, // ID of the variant to send. Used when `type` is `variant`.
 * }
 * @phpstan-type ReturnReplacementLineItemInputCustom array{
 *   bundle_id?: string, // ID of the bundle to send. Used when `type` is `bundle`.
 *   description?: string, // Description of the replacement item.
 *   fulfillment: LineItemFulfillmentRequestInput, // Fulfillment requirements for custom replacement merchandise, using the same input as an order line. Required for custom lines; catalog lines use their catalog fulfillment profile.
 *   name: string, // Name of the replacement item. Required when `type` is `custom`. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   sku?: string, // SKU of the replacement item.
 *   tax?: OrderDraftLineItemTaxRequestInput, // Tax inputs for this replacement, in the same shape as a draft order line's tax. Only merchants can supply them. Omit on a proposed line edit to keep its tax inputs. With automatic tax, custom merchandise accepts taxable (default true) and line_item_tax_category (default: the order's default category); catalog merchandise uses its catalog taxability. With external tax, send calculation; an unambiguous original calculation for matching returned merchandise at the original destination is reused when you omit it.
 *   type: 'custom', // The source of the replacement merchandise: variant, bundle, or custom.
 *   unit_price_money?: Money, // Price of one replacement unit. Required when `type` is `custom` or `pricing_basis` is `merchant_agreed_price`.
 *   variant_id?: string, // ID of the variant to send. Used when `type` is `variant`.
 * }
 * @phpstan-type ReturnReplacementLineItemInput ReturnReplacementLineItemInputVariant|ReturnReplacementLineItemInputBundle|ReturnReplacementLineItemInputCustom
 * @phpstan-type ReturnProcessResolutionInput array{
 *   adjustments?: list<ReturnResolutionAdjustmentInput>, // Fees, credits, and waivers for the enclosing return line. Flint applies the policy restocking fee unless you send a restocking deduction or waiver for that line.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   gift_card_refund_destination?: 'original'|'new_gift_card', // Where the gift-card-paid portion is refunded. original credits the original gift card; new_gift_card issues new gift cards. Accepted for refund, exchange, and correction, except a correction of store_credit. Omit for store_credit, replacement, and no_monetary_action; sending it returns INVALID_REQUEST with a NOT_ALLOWED detail at gift_card_refund_destination and conflicting_fields naming resolution_type. Store credit and its corrections always issue new gift cards. PATCH can change it only while proposed. Retry persists the chosen destination before starting the new attempt.
 *   metadata?: MetadataInput, // Caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 *   pricing_basis?: 'original_price'|'current_price'|'merchant_agreed_price', // Required for merchant exchange and replacement requests. original_price preserves the selected units' net paid amounts using refund allocation; current_price uses catalog prices; merchant_agreed_price uses each supplied unit_price_money. Buyer requests must omit pricing_basis: replacements use original_price; exchanges use original_price when every replacement matches selected returned merchandise by variant, bundle, or product, otherwise current_price.
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 *   replacement_line_items?: list<ReturnReplacementLineItemInput>, // Merchandise the buyer receives instead, up to 100. Send with `exchange` or `replacement`.
 *   resolution_type: 'refund'|'exchange'|'replacement'|'no_monetary_action'|'store_credit', // What the buyer gets for the approved quantity.
 * }
 * @phpstan-type ProcessExistingReturnLineItemInput array{
 *   decision?: ReturnProcessDecision, // The decision for this line, as an assertion about the committed terms.
 *   disposition?: ReturnProcessDispositionInput, // A disposition to record for this line's units.
 *   inspection?: ReturnProcessInspectionInput, // An inspection to record for this line's units.
 *   received_quantity?: int, // Whole number of units received. It must equal the line's committed return_required_quantity; fractional quantities are not supported.
 *   resolution?: ReturnProcessResolutionInput, // A resolution to create and confirm for this line.
 *   return_line_item_id: string, // ID of the Return line to act on.
 * }
 * @phpstan-type ReturnSourceSystemInput array{
 *   external_source_id?: string, // Your source system's identifier. Required when source_system_type is pos, wms, erp, or other; not allowed when source_system_type is manual. Don't put secrets in this field.
 *   source_system_type: 'manual'|'pos'|'wms'|'erp'|'other', // Source of the event: manual for a manual entry, pos for a point of sale, wms for a warehouse management system, erp for an enterprise resource planning system, or other for another external system. Flint-authored events use flint in responses.
 * }
 * @phpstan-type ReturnProcessReceiptInput array{
 *   external_actor_id?: string, // Your identifier for the actor who recorded the event. Don't put secrets in this field.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   received_at: string|\DateTimeInterface, // When the event occurred, at most 5 minutes in the future.
 *   receiving_location_id: string, // ID of the Location that received the goods.
 *   source_system?: ReturnSourceSystemInput, // System that recorded the observation. `null` when no source system was recorded.
 * }
 * @phpstan-type ProcessExistingReturnRequest array{
 *   completion_mode?: 'manual'|'automatic', // Omit to use the mode shared by all pinned policies that set completion_mode, or automatic when no pinned policy sets one. Conflicting pinned policy modes return 400 naming completion_mode only when completion_mode is omitted. An explicit manual or automatic value is used as sent. On an open Return, omit to keep its committed mode. Sending that mode is accepted; a different mode returns 409 ACTION_NOT_ALLOWED with reason field_locked and param completion_mode.
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   line_items: list<ProcessExistingReturnLineItemInput>, // One decision for each line.
 *   receipt?: ReturnProcessReceiptInput, // A receipt to record for the Return.
 * }
 * @phpstan-type ReopenReturnRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   reason: 'linked_effect_changed'|'correction_required'|'additional_merchandise_received'|'merchant_request'|'other', // Why the Return is being reopened.
 *   reason_message?: string, // Optional detail about `reason`, kept with the record.
 * }
 */
final class Returns extends \Flint\Core\Service
{
    /**
     * List returns
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\ReturnModel>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/returns', [], $params, null);
    }

    /**
     * Create return
     *
     * @param CreateReturnRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\ReturnModel
    {
        return $this->api->call('POST /v1/returns', [], $params, $idempotencyKey);
    }

    /**
     * Get return
     *
     * @param GetParams $params
     * @throws \Flint\FlintException
     */
    public function get(string $returnId, #[\SensitiveParameter] array $params = []): \Flint\Model\ReturnModel
    {
        return $this->api->call('GET /v1/returns/{return_id}', [$returnId], $params, null);
    }

    /**
     * Update return
     *
     * @param UpdateReturnRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $returnId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ReturnModel
    {
        return $this->api->call('PATCH /v1/returns/{return_id}', [$returnId], $params, $idempotencyKey);
    }

    /**
     * Create a return access link
     *
     * @param CreateAccessLinkParams $params
     * @throws \Flint\FlintException
     */
    public function createAccessLink(string $returnId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\AccessLink
    {
        return $this->api->call('POST /v1/returns/{return_id}/access-links', [$returnId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * List return activities
     *
     * @param ListActivitiesParams $params
     * @return \Flint\Page<\Flint\Model\ReturnActivity>
     * @throws \Flint\FlintException
     */
    public function listActivities(string $returnId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/returns/{return_id}/activities', [$returnId], $params, null);
    }

    /**
     * Cancel return
     *
     * @param CancelReturnRequest $params
     * @throws \Flint\FlintException
     */
    public function cancel(string $returnId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ReturnModel
    {
        return $this->api->call('POST /v1/returns/{return_id}/cancel', [$returnId], $params, $idempotencyKey);
    }

    /**
     * Complete return
     *
     * @param CompleteReturnRequest $params
     * @throws \Flint\FlintException
     */
    public function complete(string $returnId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\ReturnModel
    {
        return $this->api->call('POST /v1/returns/{return_id}/complete', [$returnId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Decide return
     *
     * @param DecideReturnRequest $params
     * @throws \Flint\FlintException
     */
    public function decide(string $returnId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ReturnModel
    {
        return $this->api->call('POST /v1/returns/{return_id}/decide', [$returnId], $params, $idempotencyKey);
    }

    /**
     * List return line items
     *
     * @param ListLineItemsParams $params
     * @return \Flint\Page<\Flint\Model\ReturnLineItem>
     * @throws \Flint\FlintException
     */
    public function listLineItems(string $returnId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/returns/{return_id}/line-items', [$returnId], $params, null);
    }

    /**
     * Add return line item
     *
     * @param AddReturnLineItemRequest $params
     * @throws \Flint\FlintException
     */
    public function createLineItem(string $returnId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ReturnModel
    {
        return $this->api->call('POST /v1/returns/{return_id}/line-items', [$returnId], $params, $idempotencyKey);
    }

    /**
     * Delete return line item
     *
     * @param DeleteLineItemParams $params
     * @throws \Flint\FlintException
     */
    public function deleteLineItem(string $returnId, string $returnLineItemId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\ReturnModel
    {
        return $this->api->call('DELETE /v1/returns/{return_id}/line-items/{return_line_item_id}', [$returnId, $returnLineItemId], $params, $idempotencyKey);
    }

    /**
     * Get return line item
     *
     * @throws \Flint\FlintException
     */
    public function getLineItem(string $returnId, string $returnLineItemId): \Flint\Model\ReturnLineItem
    {
        return $this->api->call('GET /v1/returns/{return_id}/line-items/{return_line_item_id}', [$returnId, $returnLineItemId], null, null);
    }

    /**
     * Update return line item
     *
     * @param UpdateReturnLineItemRequest $params
     * @throws \Flint\FlintException
     */
    public function updateLineItem(string $returnId, string $returnLineItemId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ReturnModel
    {
        return $this->api->call('PATCH /v1/returns/{return_id}/line-items/{return_line_item_id}', [$returnId, $returnLineItemId], $params, $idempotencyKey);
    }

    /**
     * Cancel return line item
     *
     * @param CancelReturnLineItemRequest $params
     * @throws \Flint\FlintException
     */
    public function cancelLineItem(string $returnId, string $returnLineItemId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ReturnModel
    {
        return $this->api->call('POST /v1/returns/{return_id}/line-items/{return_line_item_id}/cancel', [$returnId, $returnLineItemId], $params, $idempotencyKey);
    }

    /**
     * Waive return line inspection
     *
     * @param WaiveReturnLineInspectionRequest $params
     * @throws \Flint\FlintException
     */
    public function waiveLineItemInspection(string $returnId, string $returnLineItemId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ReturnModel
    {
        return $this->api->call('POST /v1/returns/{return_id}/line-items/{return_line_item_id}/waive-inspection', [$returnId, $returnLineItemId], $params, $idempotencyKey);
    }

    /**
     * Process existing return
     *
     * @param ProcessExistingReturnRequest $params
     * @throws \Flint\FlintException
     */
    public function process(string $returnId, #[\SensitiveParameter] array $params, string $idempotencyKey): \Flint\Model\ReturnProcessResult
    {
        return $this->api->call('POST /v1/returns/{return_id}/process', [$returnId], $params, $idempotencyKey);
    }

    /**
     * Reopen return
     *
     * @param ReopenReturnRequest $params
     * @throws \Flint\FlintException
     */
    public function reopen(string $returnId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\ReturnModel
    {
        return $this->api->call('POST /v1/returns/{return_id}/reopen', [$returnId], $params, $idempotencyKey);
    }
}

<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<'refund'|'exchange'|'replacement'|'no_monetary_action'|'store_credit'|string> $allowed_resolution_types Resolution types the proposal allows.
 * @property-read 'refund'|'store_credit'|'no_monetary_action'|string|null $automatic_resolution_type The refund, store_credit, or no_monetary_action that Flint creates and confirms automatically, using the policy default or buyer request according to the policy selection mode. Absent for manual resolution, including buyer_requested when the line has no requested_resolution_type.
 * @property-read int $based_on_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read bool $is_inspection_required Whether the proposal requires inspection of the returned units.
 * @property-read string|null $receiving_location_id ID of the Location the proposal sends returned merchandise to.
 * @property-read 'after_approval'|'after_handoff'|'after_receipt'|'after_inspection'|'manual'|string|null $release_timing The policy timing, or after_inspection when merchandise and inspection are required, after_receipt when merchandise is required without inspection, or after_approval when no merchandise is required. This fill never counts as a policy deviation. Applies to every resolution type, including exchanges and replacements. manual is held until a merchant calls POST /v1/return-resolutions/{id}/release.
 * @property-read int $return_required_quantity Whole-number quantity; fractional quantities are not supported.
 */
class ReturnLineItemDecisionProposal extends \Flint\FlintObject
{
    protected const FIELDS = ['allowed_resolution_types', 'automatic_resolution_type', 'based_on_quantity', 'is_inspection_required', 'receiving_location_id', 'release_timing', 'return_required_quantity'];
}

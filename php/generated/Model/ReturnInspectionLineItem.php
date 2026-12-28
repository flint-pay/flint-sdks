<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $acceptance_decided_at RFC3339 timestamp.
 * @property-read \Flint\Model\ReturnActor|null $acceptance_decided_by Who made the acceptance decision.
 * @property-read 'inspection_result'|'return_policy'|'manual_review'|'other'|string|null $acceptance_decision_reason Why the units were accepted or rejected after review.
 * @property-read string|null $acceptance_decision_reason_message Detail about `acceptance_decision_reason`.
 * @property-read 'accepted'|'rejected'|'review_required'|string $acceptance_status Whether the inspected units were accepted, rejected, or need a merchant's decision.
 * @property-read int $available_disposition_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read 'new'|'unopened'|'opened'|'used'|'damaged'|'defective'|'incomplete'|'undetermined'|string $condition `undetermined`: The item's condition could not be assessed.
 * @property-read list<'matches_expected_item'|'wrong_item'|'damaged'|'defective'|'used'|'missing_parts'|'empty_package'|'counterfeit_suspected'|'other'|string> $finding_codes What the inspection found. Up to 50 values, none repeated.
 * @property-read string|null $internal_note Note for your own team about this line.
 * @property-read int $quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read string|null $return_id Return that owns return_line_item_id. `null` when return_line_item_id is null.
 * @property-read string $return_inspection_id ID of the inspection the line belongs to.
 * @property-read string $return_inspection_line_item_id Unique identifier for this return inspection line item, prefixed `retinli_`.
 * @property-read string|null $return_line_item_id ID of the Return line inspected.
 * @property-read string $return_receipt_id Receipt that owns return_receipt_line_item_id.
 * @property-read string $return_receipt_line_item_id ID of the receipt line inspected.
 * @property-read list<'decide'|string> $supported_actions Actions that can succeed now. Actions the API key or token doesn't have the scope for are left out. `decide` is listed while the inspection is current and the line's `acceptance_status` is `review_required`. Otherwise empty.
 */
class ReturnInspectionLineItem extends \Flint\FlintObject
{
    protected const FIELDS = ['acceptance_decided_at', 'acceptance_decided_by', 'acceptance_decision_reason', 'acceptance_decision_reason_message', 'acceptance_status', 'available_disposition_quantity', 'condition', 'finding_codes', 'internal_note', 'quantity', 'return_id', 'return_inspection_id', 'return_inspection_line_item_id', 'return_line_item_id', 'return_receipt_id', 'return_receipt_line_item_id', 'supported_actions'];
    protected const TYPES = [
        'acceptance_decided_by' => \Flint\Model\ReturnActor::class,
    ] + parent::TYPES;
}

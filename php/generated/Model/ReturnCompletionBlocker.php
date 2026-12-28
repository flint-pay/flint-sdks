<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'decision_pending'|'handoff_pending'|'receipt_pending'|'inspection_pending'|'inspection_review_required'|'disposition_required'|'resolution_not_selected'|'resolution_pending'|'resolution_requires_action'|'resolution_failed'|'merchandise_exception'|string $code What is still owed before this Return can complete. Each blocker names its Return line, except resolution_pending for a correction and merchandise_exception for unidentified units. resolution_* codes also name return_resolution_id when a resolution exists; merchandise_exception also names return_receipt_id. An empty completion_blockers array means nothing is outstanding.
 * @property-read string $message Explanation of what is still owed.
 * @property-read string|null $return_id Return that owns return_line_item_id. `null` when return_line_item_id is null.
 * @property-read string|null $return_line_item_id ID of the Return line the entry is about.
 * @property-read string|null $return_receipt_id ID of the receipt holding this blocker up.
 * @property-read string|null $return_resolution_id ID of the resolution holding this blocker up.
 */
class ReturnCompletionBlocker extends \Flint\FlintObject
{
    protected const FIELDS = ['code', 'message', 'return_id', 'return_line_item_id', 'return_receipt_id', 'return_resolution_id'];
}

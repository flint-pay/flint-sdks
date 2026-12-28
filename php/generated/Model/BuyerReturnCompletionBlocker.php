<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'resolution_pending'|'handoff_pending'|'resolution_not_selected'|'resolution_requires_action'|'resolution_failed'|string $code A blocker the buyer can resolve. resolution_pending is included only for a payable resolution.
 * @property-read string $message Explanation of what is still owed.
 * @property-read string|null $return_id Return that owns return_line_item_id. `null` when return_line_item_id is null.
 * @property-read string|null $return_line_item_id ID of the Return line the entry is about.
 * @property-read string|null $return_resolution_id ID of the resolution holding this blocker up.
 */
class BuyerReturnCompletionBlocker extends \Flint\FlintObject
{
    protected const FIELDS = ['code', 'message', 'return_id', 'return_line_item_id', 'return_resolution_id'];
}

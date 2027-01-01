<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read 'after_approval'|'after_handoff'|'after_receipt'|'after_inspection'|'manual'|string|null $release_timing Release gate for every resolution type, including exchanges and replacements. Released after the Return is approved. Released after the buyer hands back the required merchandise. Released after the required merchandise is received. Released after the required merchandise passes inspection. Held until a merchant calls POST /v1/return-resolutions/{id}/release.
 * @property-read string $return_id Return that owns return_line_item_id.
 * @property-read string $return_line_item_id ID of the Return line the resolution covers.
 * @property-read string $return_resolution_id ID of the resolution the line belongs to.
 * @property-read string $return_resolution_line_item_id ID of an existing resolution line to keep. Leave out to add a new line.
 * @property-read \Flint\Model\Money $returned_total_money Value of the returned units this line covers. Zero for `no_monetary_action`.
 */
class ReturnResolutionLineItem extends \Flint\FlintObject
{
    protected const FIELDS = ['quantity', 'release_timing', 'return_id', 'return_line_item_id', 'return_resolution_id', 'return_resolution_line_item_id', 'returned_total_money'];
    protected const TYPES = [
        'returned_total_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

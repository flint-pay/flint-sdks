<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $available_disposition_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read int $quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read string|null $return_id Return that owns return_line_item_id. `null` when return_line_item_id is null.
 * @property-read string|null $return_line_item_id ID of the Return line the units were matched to. Absent for unverified units.
 * @property-read string $return_receipt_id ID of the receipt the line belongs to.
 * @property-read string $return_receipt_line_item_id Unique identifier for this return receipt line item, prefixed `retrcli_`.
 * @property-read list<'verify'|string> $supported_actions Actions that can succeed now. Actions the API key or token doesn't have the scope for are left out. `verify` is listed while the receipt is current and the line's `verification_status` is `unverified`. Otherwise empty.
 * @property-read \Flint\Model\ReturnUnverifiedItem|null $unverified_item What the operator recorded for units that match no line. Present on `unverified` lines.
 * @property-read 'order_match_confirmed'|'sku_match_confirmed'|'inspection_confirmed'|'merchant_review'|'other'|string|null $verification_reason Why the units were verified against the line.
 * @property-read string|null $verification_reason_message Detail about `verification_reason`.
 * @property-read 'matched'|'unverified'|'excess'|string $verification_status Whether the units are matched to a line.
 * @property-read string|null $verified_at RFC3339 timestamp.
 * @property-read \Flint\Model\ReturnActor|null $verified_by Who verified the line.
 */
class ReturnReceiptLineItem extends \Flint\FlintObject
{
    protected const FIELDS = ['available_disposition_quantity', 'quantity', 'return_id', 'return_line_item_id', 'return_receipt_id', 'return_receipt_line_item_id', 'supported_actions', 'unverified_item', 'verification_reason', 'verification_reason_message', 'verification_status', 'verified_at', 'verified_by'];
    protected const TYPES = [
        'unverified_item' => \Flint\Model\ReturnUnverifiedItem::class,
        'verified_by' => \Flint\Model\ReturnActor::class,
    ] + parent::TYPES;
}

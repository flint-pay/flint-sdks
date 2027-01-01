<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'handoff_pending'|'receipt_pending'|'inspection_pending'|'manual_release_pending'|'buyer_payment_pending'|'refund_pending'|'replacement_order_pending'|'fulfillment_pending'|string $code handoff_pending: The buyer has not handed off the required merchandise. receipt_pending: Required merchandise has not been received. inspection_pending: An inspection hasn't accepted enough units, or a no_monetary_action resolution is waiting for dispositions or for the line's other resolutions to complete. manual_release_pending: The merchant must release the resolution. buyer_payment_pending: The buyer's balance has not been collected. refund_pending: A linked Refund has not succeeded. replacement_order_pending: The replacement Order has not been created. fulfillment_pending: The replacement Order, in linked_resource, has units not yet fulfilled.
 * @property-read \Flint\Model\ResourceReference|null $linked_resource The resource the blocker waits on, such as a Refund or the replacement Order.
 * @property-read string|null $return_id Return that owns return_line_item_id. `null` when return_line_item_id is null.
 * @property-read string|null $return_line_item_id ID of the Return line the blocker gates. Absent when it applies to the whole resolution.
 */
class ReturnResolutionExecutionBlocker extends \Flint\FlintObject
{
    protected const FIELDS = ['code', 'linked_resource', 'return_id', 'return_line_item_id'];
    protected const TYPES = [
        'linked_resource' => \Flint\Model\ResourceReference::class,
    ] + parent::TYPES;
}

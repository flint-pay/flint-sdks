<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $fulfillment_id ID of the fulfillment the units were delivered in.
 * @property-read string $order_line_item_id ID of the order line item being returned.
 * @property-read int $requested_quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read 'refund'|'exchange'|'replacement'|'no_monetary_action'|'store_credit'|string|null $requested_resolution_type Outcome requested for this line. Eligibility checks it against the policy's allowed resolution types.
 * @property-read string|null $return_reason_id ID of the return reason for this line. The reason must be active.
 */
class ReturnEligibilityLineItemInput extends \Flint\FlintObject
{
    protected const FIELDS = ['fulfillment_id', 'order_line_item_id', 'requested_quantity', 'requested_resolution_type', 'return_reason_id'];
}

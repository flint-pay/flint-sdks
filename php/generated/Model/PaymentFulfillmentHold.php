<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'external_payment_hold'|'external_payment_hold_released'|string $reason Why the hold exists, which follows its status.
 * @property-read string|null $released_at RFC3339 timestamp.
 * @property-read string $requested_at RFC3339 timestamp.
 * @property-read 'pause_fulfillment'|'reevaluate_fulfillment'|string $required_action What to do with fulfillment for this payment now. It follows the hold's status.
 * @property-read 'active'|'released'|string $status Whether the hold is in force.
 * @property-read string $updated_at RFC3339 timestamp.
 */
class PaymentFulfillmentHold extends \Flint\FlintObject
{
    protected const FIELDS = ['reason', 'released_at', 'requested_at', 'required_action', 'status', 'updated_at'];
}

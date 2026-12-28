<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'refund_unavailable'|'payment_disputed'|'bank_debit_returned'|'store_credit_unavailable'|string $reason Why the order cannot fund this resolution type.
 * @property-read 'refund'|'store_credit'|string $resolution_type The resolution type the order cannot fund.
 */
class ReturnResolutionUnavailability extends \Flint\FlintObject
{
    protected const FIELDS = ['reason', 'resolution_type'];
}

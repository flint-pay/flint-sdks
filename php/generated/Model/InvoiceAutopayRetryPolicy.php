<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<int> $retry_day_offsets Days after the due date to retry, from 1 to 30, in strictly increasing order, at most 5.
 */
class InvoiceAutopayRetryPolicy extends \Flint\FlintObject
{
    protected const FIELDS = ['retry_day_offsets'];
}

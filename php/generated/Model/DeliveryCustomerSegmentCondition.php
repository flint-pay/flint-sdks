<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<string> $values Customer segments to match, from 1 to 100 unique values. Matches when the customer's segment is one of them.
 */
class DeliveryCustomerSegmentCondition extends \Flint\FlintObject
{
    protected const FIELDS = ['values'];
}

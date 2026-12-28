<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Address|null $address Billing address from the payment credential. Null when unavailable, such as an ACH bank debit, which records only the account holder's name.
 * @property-read string|null $name Billing name from the payment credential. Null when unavailable, such as a credential that records only an address.
 */
class BillingContact extends \Flint\FlintObject
{
    protected const FIELDS = ['address', 'name'];
    protected const TYPES = [
        'address' => \Flint\Model\Address::class,
    ] + parent::TYPES;
}

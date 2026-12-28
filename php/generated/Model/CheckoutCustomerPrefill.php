<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Address|null $billing_address The customer's default billing address. Omitted when the customer has none.
 * @property-read string $email The customer's email.
 * @property-read \Flint\Model\Address|null $shipping_address The customer's default shipping address. Omitted when the customer has none.
 * @property-read string|null $shipping_recipient_name Recipient name of the customer's default shipping address. Present whenever `shipping_address` is.
 */
class CheckoutCustomerPrefill extends \Flint\FlintObject
{
    protected const FIELDS = ['billing_address', 'email', 'shipping_address', 'shipping_recipient_name'];
    protected const TYPES = [
        'billing_address' => \Flint\Model\Address::class,
        'shipping_address' => \Flint\Model\Address::class,
    ] + parent::TYPES;
}

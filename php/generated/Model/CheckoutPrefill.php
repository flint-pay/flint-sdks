<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Address|null $billing_address The billing address to fill in.
 * @property-read string|null $email The buyer's email address to fill in.
 * @property-read string|null $phone The buyer's phone number to fill in.
 * @property-read \Flint\Model\Address|null $shipping_address The shipping address to fill in.
 * @property-read string|null $shipping_recipient_name The name of the person receiving the delivery, to fill in with the shipping address.
 */
class CheckoutPrefill extends \Flint\FlintObject
{
    protected const FIELDS = ['billing_address', 'email', 'phone', 'shipping_address', 'shipping_recipient_name'];
    protected const TYPES = [
        'billing_address' => \Flint\Model\Address::class,
        'shipping_address' => \Flint\Model\Address::class,
    ] + parent::TYPES;
}

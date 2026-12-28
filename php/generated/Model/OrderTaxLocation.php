<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Address|null $address Omitted for a checkout session credential that doesn't act for the customer the buyer verified.
 * @property-read 'provided'|'fulfillment'|'customer'|'location'|'merchant'|string $address_source Where the tax address came from.
 * @property-read 'postal_code'|'tax_address'|'billing_address'|'shipping_address'|'business_address'|string $address_type The kind of address Flint used to calculate tax.
 * @property-read string|null $customer_id ID of the customer whose saved address Flint used, when `address_source` is `customer`.
 * @property-read string|null $fulfillment_id ID of the fulfillment whose shipping address Flint used. Absent when the address is the order's `delivery_destination`.
 * @property-read string|null $location_id ID of the pickup store whose address Flint used, when `address_source` is `location`.
 */
class OrderTaxLocation extends \Flint\FlintObject
{
    protected const FIELDS = ['address', 'address_source', 'address_type', 'customer_id', 'fulfillment_id', 'location_id'];
    protected const TYPES = [
        'address' => \Flint\Model\Address::class,
    ] + parent::TYPES;
}

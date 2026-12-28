<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Address $address The postal address.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string $customer_address_id Unique identifier for this customer address, prefixed `caddr_`.
 * @property-read string $customer_id ID of the customer this address belongs to.
 * @property-read bool $is_default_billing Whether this is the customer's default billing address. At most one saved address holds each default.
 * @property-read bool $is_default_shipping Whether this is the customer's default shipping address. At most one saved address holds each default.
 * @property-read string|null $label Limited to 100 characters (Unicode code points).
 * @property-read string|null $phone E.164 phone number. Limited to 30 characters (Unicode code points).
 * @property-read string $recipient_name Limited to 255 characters (Unicode code points).
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 */
class CustomerAddress extends \Flint\FlintObject
{
    protected const FIELDS = ['address', 'created_at', 'customer_address_id', 'customer_id', 'is_default_billing', 'is_default_shipping', 'label', 'phone', 'recipient_name', 'updated_at', 'version'];
    protected const TYPES = [
        'address' => \Flint\Model\Address::class,
    ] + parent::TYPES;
}

<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool $checkout_reminders A reminder after leaving checkout without paying. `true` unless the buyer turned it off. Flint stops sending this email when it is `false`; if you send this kind of email yourself, do not send it either.
 * @property-read string|null $customer_id ID of the customer whose current email address these preferences belong to. `null` when the address has no current customer.
 * @property-read string $email The customer's current email address. The preferences belong to this address, so they also apply to guest checkouts and other customers with the same address, and they change when the customer's email changes. On address lookup, the address as sent, trimmed.
 * @property-read bool $shipping_updates Emails about shipments and deliveries. `true` unless the buyer turned them off. Flint stops sending this email when it is `false`; if you send this kind of email yourself, do not send it either.
 * @property-read int|null $version The customer's preference version. Advances when either category changes for this address or the customer's email address changes. `null` when the address has no current customer.
 */
class CustomerEmailPreferences extends \Flint\FlintObject
{
    protected const FIELDS = ['checkout_reminders', 'customer_id', 'email', 'shipping_updates', 'version'];
}

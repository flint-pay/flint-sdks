<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $created_at RFC3339 timestamp.
 * @property-read string $customer_id Unique identifier for this customer, prefixed `cus_`.
 * @property-read string|null $email Customer email. `null` when the customer has none. Unique among the environment's customers.
 * @property-read string|null $name Customer name. `null` when none is set.
 * @property-read string|null $phone Customer phone number. `null` when none is set.
 * @property-read 'active'|'deletion_processing'|'deleted'|string $status Where the customer is in the deletion lifecycle.
 * @property-read string|null $updated_at RFC3339 timestamp.
 */
class ExpandedCustomerSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'customer_id', 'email', 'name', 'phone', 'status', 'updated_at'];
}

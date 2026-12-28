<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $archived_at When this price list was soft-deleted, as an RFC3339 timestamp. Null when it has not been archived.
 * @property-read string $created_at When this price list was created, as an RFC3339 timestamp.
 * @property-read string $currency Immutable currency of every price in this list. Currently USD. Uses ISO 4217 currency codes.
 * @property-read list<string> $customer_segments Customer.segment labels assigned to this list. Empty when no segments are assigned.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system. `null` when unset.
 * @property-read string $merchant_id Identifier of the merchant that owns this price list.
 * @property-read array<string, string> $metadata Caller-owned metadata stored on this price list.
 * @property-read string $name Name used to identify this price list.
 * @property-read int $price_count Number of variant prices in the list.
 * @property-read string $price_list_id Stable identifier of this price list.
 * @property-read 'active'|'inactive'|'archived'|string $status Availability or retirement state. Derived as archived when archived_at is set; otherwise active or inactive.
 * @property-read string $updated_at When this price list or its prices last changed, as an RFC3339 timestamp.
 * @property-read int $version Aggregate version, increased once for a request that changes the list or its prices. No-op writes preserve it.
 */
class PriceList extends \Flint\FlintObject
{
    protected const FIELDS = ['archived_at', 'created_at', 'currency', 'customer_segments', 'external_reference_id', 'merchant_id', 'metadata', 'name', 'price_count', 'price_list_id', 'status', 'updated_at', 'version'];
    protected const TYPES = [
        'metadata' => ['*' => null],
    ] + parent::TYPES;
}

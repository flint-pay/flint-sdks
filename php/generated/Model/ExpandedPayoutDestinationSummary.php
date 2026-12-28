<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<'standard'|string> $available_payout_methods Payout methods available through Flint for this destination. Only standard is currently available.
 * @property-read string|null $bank_name Name of the bank, when your processor reports it.
 * @property-read string|null $country ISO 3166-1 alpha-2 country code.
 * @property-read string|null $created_at RFC3339 timestamp.
 * @property-read string|null $currency Currency of the destination, when known. Uses ISO 4217 currency codes.
 * @property-read bool $is_default_for_currency Whether this is the default destination for its currency. Scheduled payouts, and payouts created without payout_destination_id, go to the default, and only an active destination can be it.
 * @property-read string|null $last4 Last four digits of the account or card number.
 * @property-read string $payout_destination_id Unique identifier for this payout destination, prefixed `pdest_`.
 * @property-read 'pending'|'active'|'verification_required'|'disabled'|'archived'|'failed'|string $status Current status. Archived: deleted, and still readable by ID.
 * @property-read 'bank_account'|'debit_card'|'other'|string $type Destination type. Unmapped destination types are returned as other.
 * @property-read string|null $updated_at RFC3339 timestamp.
 * @property-read int $version Persisted version of this resource's owned state. Expanded resources and external observations can change independently.
 */
class ExpandedPayoutDestinationSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['available_payout_methods', 'bank_name', 'country', 'created_at', 'currency', 'is_default_for_currency', 'last4', 'payout_destination_id', 'status', 'type', 'updated_at', 'version'];
}

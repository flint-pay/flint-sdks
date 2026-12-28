<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<'standard'|string> $available_payout_methods Payout methods available through Flint for this destination. Only standard is currently available.
 * @property-read string|null $bank_name Name of the bank, when your processor reports it.
 * @property-read string|null $country ISO 3166-1 alpha-2 country code.
 * @property-read string $created_at When the destination was added.
 * @property-read string|null $currency Currency of the destination, when known. Uses ISO 4217 currency codes.
 * @property-read string|null $disabled_at When the destination was last disabled or archived. Absent if it never was.
 * @property-read 'destination_disabled'|'destination_removed'|'destination_unavailable'|'destination_rejected'|'destination_under_review'|'requirements_past_due'|'requirements_pending_verification'|string|null $disabled_reason Flint-normalized reason the payout destination cannot currently be used. Unknown provider/backend values are returned as destination_unavailable.
 * @property-read bool $is_default_for_currency Whether this is the default destination for its currency. Scheduled payouts, and payouts created without payout_destination_id, go to the default, and only an active destination can be it.
 * @property-read string|null $last4 Last four digits of the account or card number.
 * @property-read string $merchant_id Merchant that owns the destination.
 * @property-read array<string, string>|null $metadata Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 * @property-read string $payout_destination_id Stable identifier of the payout destination.
 * @property-read 'pending'|'active'|'verification_required'|'disabled'|'archived'|'failed'|string $status Current status. Archived: deleted, and still readable by ID.
 * @property-read string|null $status_updated_at When Flint last recorded the destination's status.
 * @property-read 'bank_account'|'debit_card'|'other'|string $type Destination type. Unmapped destination types are returned as other.
 * @property-read string $updated_at When the destination last changed.
 * @property-read int $version Persisted version of this resource's owned state. Expanded resources and external observations can change independently.
 */
class PayoutDestination extends \Flint\FlintObject
{
    protected const FIELDS = ['available_payout_methods', 'bank_name', 'country', 'created_at', 'currency', 'disabled_at', 'disabled_reason', 'is_default_for_currency', 'last4', 'merchant_id', 'metadata', 'payout_destination_id', 'status', 'status_updated_at', 'type', 'updated_at', 'version'];
    protected const TYPES = [
        'metadata' => ['*' => null],
    ] + parent::TYPES;
}

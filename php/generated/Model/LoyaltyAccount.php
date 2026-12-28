<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'merchant'|'customer_request'|'customer_deleted'|null|string|null $archived_reason Why the account was archived. Null when the account is still open.
 * @property-read int $available_points Spendable points. Subtract reserved_points from points_balance and use zero if the result is negative.
 * @property-read string $created_at When the resource was created.
 * @property-read string $customer_id The Flint ID of the customer.
 * @property-read string $enrolled_at When this account joined the program.
 * @property-read string|null $last_activity_at When the latest earn or redemption posted. Null when neither has posted.
 * @property-read int $lifetime_points The sum of earns and earn reversals, or zero if the sum is negative.
 * @property-read string $loyalty_account_id The Flint ID of the account.
 * @property-read string $loyalty_program_id The Flint ID of the program.
 * @property-read array<string, string> $metadata Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 * @property-read int $points_balance The total points in the account, including reserved points. An earn reversal can leave a negative balance.
 * @property-read int $reserved_points Points held for payment in progress.
 * @property-read 'active'|'inactive'|'archived'|string $status The account's enrollment status.
 * @property-read string $updated_at When the account last changed.
 * @property-read int $version Persisted version of this resource's owned state. Expanded resources and external observations can change independently.
 */
class LoyaltyAccount extends \Flint\FlintObject
{
    protected const FIELDS = ['archived_reason', 'available_points', 'created_at', 'customer_id', 'enrolled_at', 'last_activity_at', 'lifetime_points', 'loyalty_account_id', 'loyalty_program_id', 'metadata', 'points_balance', 'reserved_points', 'status', 'updated_at', 'version'];
    protected const TYPES = [
        'metadata' => ['*' => null],
    ] + parent::TYPES;
}

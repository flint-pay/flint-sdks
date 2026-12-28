<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at When the restriction took effect.
 * @property-read string|null $dispute_id The dispute that restricted the key.
 * @property-read 'open'|'lost'|string|null $dispute_status Whether the dispute is open or lost.
 * @property-read string|null $reason Reason for a merchant or subscription restriction.
 * @property-read string|null $refund_id The refund that restricted the key.
 * @property-read string|null $return_resolution_id The exchange or replacement resolution that restricted the key.
 * @property-read string|null $subscription_id The subscription that restricted the key.
 * @property-read 'merchant'|'refund'|'dispute'|'subscription'|'payment_reversal'|'return'|string $type What caused the restriction.
 */
class LicenseKeyRestriction extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'dispute_id', 'dispute_status', 'reason', 'refund_id', 'return_resolution_id', 'subscription_id', 'type'];
}

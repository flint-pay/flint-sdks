<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'added'|'lifted'|string $action How this restriction changed.
 * @property-read string|null $dispute_id The dispute that caused this restriction, when applicable.
 * @property-read 'license_key_restriction_change'|string $entry_type Always license_key_restriction_change for this kind of entry.
 * @property-read string $occurred_at RFC3339 timestamp.
 * @property-read string|null $refund_id The refund that caused this restriction, when applicable.
 * @property-read string $resource_timeline_entry_id Stable ID of this restriction change.
 * @property-read string|null $return_resolution_id The exchange or replacement resolution that restricted the key.
 * @property-read string|null $subscription_id The subscription that caused this restriction, when applicable.
 * @property-read 'merchant'|'refund'|'dispute'|'subscription'|'payment_reversal'|'return'|string $type What caused the restriction.
 */
class ResourceTimelineLicenseKeyRestrictionChangeEntry extends \Flint\FlintObject
{
    protected const FIELDS = ['action', 'dispute_id', 'entry_type', 'occurred_at', 'refund_id', 'resource_timeline_entry_id', 'return_resolution_id', 'subscription_id', 'type'];
}

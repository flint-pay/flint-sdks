<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $alias Name rules use to refer to this list, such as flagged_emails: a lowercase letter, then up to 127 lowercase letters, digits, or underscores. Set at creation and never changed.
 * @property-read string|null $archived_at RFC3339 timestamp. `null` when the resource isn't archived.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read \Flint\Model\ResourceReference|null $created_by The credential that created this list. Null when Flint created it, as for Flint's default lists. The reference may name an API key in the other mode.
 * @property-read int $item_count Number of values on the list now.
 * @property-read 'card_fingerprint'|'card_bin'|'email'|'email_domain'|'ip_address'|'country'|'customer_id'|'string'|'case_sensitive_string'|string $item_type Values are trimmed and compared exactly after item-type normalization for deduplication and membership. card_fingerprint is the 32-character hexadecimal value from PaymentMethod.fingerprint and is lowercased; case_sensitive_string preserves case and Unicode composition. string and email are lowercased, with accents preserved. email requires a bare address. email_domain is lowercased, has one final dot removed, and converts internationalized domains to ASCII. ip_address uses canonical IP form, including IPv4-mapped IPv6 conversion to IPv4. country uses uppercase ISO codes. card_bin preserves 6 through 8 digits, including leading zeros, and matches the full value. customer_id preserves the validated ID.
 * @property-read string $name Display name of the list.
 * @property-read 'system_default'|'merchant'|string $origin Whether Flint manages the list or the merchant created it.
 * @property-read string $risk_list_id Unique identifier for this risk list, prefixed `rl_`.
 * @property-read 'active'|'archived'|string $status Whether the list can still be used.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Version of persisted list configuration and item-count changes. External observations do not advance this counter.
 */
class RiskList extends \Flint\FlintObject
{
    protected const FIELDS = ['alias', 'archived_at', 'created_at', 'created_by', 'item_count', 'item_type', 'name', 'origin', 'risk_list_id', 'status', 'updated_at', 'version'];
    protected const TYPES = [
        'created_by' => \Flint\Model\ResourceReference::class,
    ] + parent::TYPES;
}

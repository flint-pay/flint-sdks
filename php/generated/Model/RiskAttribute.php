<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'pre_authorization'|'post_authorization'|string $available_from The stage from which the attribute's value is known.
 * @property-read list<string>|null $enum_values The values the attribute can take. Present for `enum` attributes.
 * @property-read bool $is_available Whether the attribute can be used in rules in this environment.
 * @property-read bool $is_nullable Whether the attribute can be missing from a payment.
 * @property-read 'not_applicable_except_is_missing'|string $missing_value_behavior How a comparison treats a payment that has no value for the attribute.
 * @property-read string $name Name of the attribute, as a rule's `attribute` field uses it.
 * @property-read list<'eq'|'neq'|'gt'|'gte'|'lt'|'lte'|'in'|'in_list'|'is_missing'|string> $operators Operators accepted by this attribute.
 * @property-read 'risk_scoring_not_enabled'|'ip_geolocation_not_enabled'|string|null $unavailable_reason Why the attribute can't be used in rules. Present when `is_available` is `false`.
 * @property-read 'money'|'currency'|'string'|'enum'|'country'|'email'|'ip_address'|'boolean'|'integer'|string $value_type The kind of value the attribute holds.
 */
class RiskAttribute extends \Flint\FlintObject
{
    protected const FIELDS = ['available_from', 'enum_values', 'is_available', 'is_nullable', 'missing_value_behavior', 'name', 'operators', 'unavailable_reason', 'value_type'];
}

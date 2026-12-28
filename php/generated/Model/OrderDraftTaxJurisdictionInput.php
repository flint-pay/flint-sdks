<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $code Your stable key for the jurisdiction: 1 to 128 letters, digits, `.`, `_`, `:`, or `-`, starting with a letter or digit. Reports group tax by this code.
 * @property-read string $country ISO 3166-1 alpha-2 country code.
 * @property-read 'state'|'county'|'city'|'district'|'country'|'province'|string $level The level of government that imposes the tax.
 * @property-read string $name Name of the jurisdiction, up to 200 characters. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 * @property-read string|null $state Two-letter US state at every level. Elsewhere, the ISO 3166-2 suffix (1 to 3 uppercase letters or digits), required below country level and omitted at country level.
 */
class OrderDraftTaxJurisdictionInput extends \Flint\FlintObject
{
    protected const FIELDS = ['code', 'country', 'level', 'name', 'state'];
}

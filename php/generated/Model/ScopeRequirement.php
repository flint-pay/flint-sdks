<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'all'|'any'|string $mode How the required scopes are evaluated. all requires every listed scope; any requires at least one listed scope.
 * @property-read list<string> $scopes Canonical public scope names evaluated for this authorization decision.
 */
class ScopeRequirement extends \Flint\FlintObject
{
    protected const FIELDS = ['mode', 'scopes'];
}

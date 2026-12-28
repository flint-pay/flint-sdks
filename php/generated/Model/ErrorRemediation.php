<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\NextAction>|null $next_actions Suggested actions for resolving the error, including the target resource and any required input.
 * @property-read string|null $next_steps What to change or check before attempting the operation again.
 * @property-read 'same_request'|'after_refresh'|'none'|string $retry Whether sending this request again can succeed, and how. It depends only on code and details[0].reason; the errors reference lists the value for each.
 */
class ErrorRemediation extends \Flint\FlintObject
{
    protected const FIELDS = ['next_actions', 'next_steps', 'retry'];
    protected const TYPES = [
        'next_actions' => [\Flint\Model\NextAction::class],
    ] + parent::TYPES;
}

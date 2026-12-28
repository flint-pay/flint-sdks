<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $code Code of the error the blocked action would return.
 * @property-read string|null $message Why the action is blocked.
 * @property-read string|null $next_steps What to do to unblock the action.
 * @property-read string|null $param The request field the block concerns.
 * @property-read 'merchant'|'flint'|'integrator'|'buyer'|string|null $resolution_owner Who can resolve the block.
 * @property-read bool|null $retryable Whether trying the action again after the block clears can succeed.
 */
class MoneyMovementBlockedReason extends \Flint\FlintObject
{
    protected const FIELDS = ['code', 'message', 'next_steps', 'param', 'resolution_owner', 'retryable'];
}

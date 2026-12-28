<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $reason Stripe's refusal reason in plain language. `null` when status is accepted or pending.
 * @property-read 'accepted'|'rejected'|'pending'|string $status accepted when Stripe has no outstanding descriptor requirement, rejected when Stripe reports a refusal, or pending while a change or review is unresolved.
 */
class StatementDescriptorStatus extends \Flint\FlintObject
{
    protected const FIELDS = ['reason', 'status'];
}

<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read 'complete'|'not_started'|string $initial_onboarding The onboarding state the sandbox starts in, and returns to when you reset it. `complete` prefills a verified test identity; `not_started` leaves requirements due so you can rehearse onboarding.
 * @property-read bool $is_default Whether this is the merchant's one default sandbox. It can be reset but cannot be archived.
 * @property-read string $name Sandbox name. Archiving appends (Archived XXXXXXXX) to free the original name for reuse.
 * @property-read string|null $reset_failed_at When the last reset stopped after repeated failures. Before data deletion starts, the sandbox keeps its previous data and remains usable. Once deletion starts, requests are blocked until you retry the reset or archive a non-default sandbox. Null when no reset has failed or a later reset succeeded.
 * @property-read string $sandbox_id Unique identifier for this sandbox, prefixed `test_`.
 * @property-read 'active'|'archived'|string $status Sandbox availability. Active sandboxes accept test requests. Archived sandboxes are retired, with their API keys revoked; reset preserves an active sandbox and its credentials.
 * @property-read string $updated_at RFC3339 timestamp.
 */
class Sandbox extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'initial_onboarding', 'is_default', 'name', 'reset_failed_at', 'sandbox_id', 'status', 'updated_at'];
}

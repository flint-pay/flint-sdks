<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at When the test clock was created, in real time.
 * @property-read string $frozen_at The time the test clock shows. Customers created on the clock, and their subscriptions, treat it as the current time. After you advance the clock, `frozen_at` is the time you advanced it to, while `status` is `advancing` and after.
 * @property-read string|null $name Your label for the test clock. Omitted when you didn't set one.
 * @property-read 'ready'|'advancing'|'failed'|'archived'|string $status Where the test clock is in its lifecycle. Read it before advancing, and after an advance until it's `ready` or `failed`.
 * @property-read string $test_clock_id Unique identifier for the test clock.
 * @property-read string $updated_at When the test clock last changed, in real time.
 * @property-read int $version Persisted version of this resource's owned state. Expanded resources and external observations can change independently.
 */
class TestClock extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'frozen_at', 'name', 'status', 'test_clock_id', 'updated_at', 'version'];
}

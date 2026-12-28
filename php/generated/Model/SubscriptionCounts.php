<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $active Number of subscriptions with the stored status `active`, including those scheduled to cancel or on a billing hold.
 * @property-read int $past_due Number of counted subscriptions with status `past_due`.
 * @property-read int $paused Number of counted subscriptions with status `paused`.
 */
class SubscriptionCounts extends \Flint\FlintObject
{
    protected const FIELDS = ['active', 'past_due', 'paused'];

    /** @return array{active: int, past_due: int, paused: int} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}

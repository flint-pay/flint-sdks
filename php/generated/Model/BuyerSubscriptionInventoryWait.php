<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $started_at RFC3339 timestamp.
 */
class BuyerSubscriptionInventoryWait extends \Flint\FlintObject
{
    protected const FIELDS = ['started_at'];

    /** @return array{started_at: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}

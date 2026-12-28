<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $customer_id ID of the customer whose sessions were revoked.
 * @property-read int $revoked_count Number of sessions this call revoked. Sessions that were already revoked are not counted.
 */
class CustomerSessionsRevocation extends \Flint\FlintObject
{
    protected const FIELDS = ['customer_id', 'revoked_count'];

    /** @return array{customer_id: string, revoked_count: int} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}

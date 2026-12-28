<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $customer_id ID of the customer the guest purchases now belong to.
 * @property-read string $email The verified email address whose guest purchases were linked.
 * @property-read string $linked_at RFC3339 timestamp.
 * @property-read int $linked_order_count Number of guest orders linked to the customer by this request.
 */
class GuestPurchaseLink extends \Flint\FlintObject
{
    protected const FIELDS = ['customer_id', 'email', 'linked_at', 'linked_order_count'];

    /** @return array{customer_id: string, email: string, linked_at: string, linked_order_count: int} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}

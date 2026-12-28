<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $connection_token Single-use Stripe Terminal connection token, scoped to the reader's Stripe location. Create another session when the SDK asks for a new token.
 * @property-read string $location_id The Stripe Terminal location ID the SDK's Tap to Pay connection requires. This is a Stripe ID, not a Flint location ID.
 */
class ReaderConnectionSessionStripe extends \Flint\FlintObject
{
    protected const FIELDS = ['connection_token', 'location_id'];

    /** @return array{connection_token: string, location_id: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}

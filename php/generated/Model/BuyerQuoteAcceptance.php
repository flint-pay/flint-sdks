<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $accepted_at RFC3339 timestamp.
 * @property-read string $accepted_by_name Name supplied when the offer was accepted.
 * @property-read string $quote_revision_id ID of the accepted revision.
 * @property-read 'buyer'|'merchant'|string $source Who recorded the response.
 */
class BuyerQuoteAcceptance extends \Flint\FlintObject
{
    protected const FIELDS = ['accepted_at', 'accepted_by_name', 'quote_revision_id', 'source'];
}

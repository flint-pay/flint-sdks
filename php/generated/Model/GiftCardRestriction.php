<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $dispute_id Present only for type funding_dispute. The dispute on the payment that funded value on this card.
 * @property-read 'open'|'lost'|string|null $dispute_status Present only for type funding_dispute. A copy of the funding dispute's current state. lost means the loss must be honored with a gift card funding disposition before the card can be spent.
 * @property-read 'suspicious_activity'|'customer_request'|'support_issue'|string|null $reason Present only for type merchant_freeze. The merchant's freeze reason.
 * @property-read 'merchant_freeze'|'funding_dispute'|string $type The kind of restriction. merchant_freeze is a freeze requested by the merchant. funding_dispute is a dispute on the payment that funded value on this card.
 */
class GiftCardRestriction extends \Flint\FlintObject
{
    protected const FIELDS = ['dispute_id', 'dispute_status', 'reason', 'type'];
}

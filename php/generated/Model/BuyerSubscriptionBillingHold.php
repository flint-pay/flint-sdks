<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'payment_account_disconnected'|'billing_address_required'|'other'|string $reason The reported cause of the billing hold.
 */
class BuyerSubscriptionBillingHold extends \Flint\FlintObject
{
    protected const FIELDS = ['reason'];
}

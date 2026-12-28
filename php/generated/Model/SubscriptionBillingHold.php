<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'configuration'|'platform_review'|'flint_restriction'|'payment_account_disconnected'|'automatic_tax_destination_unsupported'|'other'|string $reason Why subscription billing cannot proceed. Treat unrecognized values as other.
 * @property-read string $started_at When this billing hold started.
 */
class SubscriptionBillingHold extends \Flint\FlintObject
{
    protected const FIELDS = ['reason', 'started_at'];
}

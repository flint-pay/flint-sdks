<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $invoice_id ID of the invoice recorded for the renewal that stock is blocking. Merchant credentials only.
 * @property-read string|null $order_id ID of the order waiting for stock, if one was created. Merchant credentials only.
 * @property-read string $started_at RFC3339 timestamp.
 */
class SubscriptionInventoryWait extends \Flint\FlintObject
{
    protected const FIELDS = ['invoice_id', 'order_id', 'started_at'];
}

<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'exception_state'|'auto_refund'|string|null $post_payment_inventory_failure_action What Flint does when it can't deduct stock for an order after the order is paid.
 * @property-read 'inventory_blocked_open_invoice'|'past_due'|string|null $subscription_inventory_block_action What happens when a subscription renewal cannot get stock. inventory_blocked_open_invoice creates an open invoice with collection_block_status inventory_blocked, external collection, caller-managed delivery, and no due date. past_due moves the subscription to past due.
 */
class InventoryOriginPolicy extends \Flint\FlintObject
{
    protected const FIELDS = ['post_payment_inventory_failure_action', 'subscription_inventory_block_action'];
}

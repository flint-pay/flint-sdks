<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $completed_count Number of paid checkout sessions started from this link.
 * @property-read string|null $created_at RFC3339 timestamp.
 * @property-read string|null $description Text about what the link sells, returned to buyers when they open it.
 * @property-read string $name Name of the payment link.
 * @property-read string $payment_link_id Unique identifier for this payment link, prefixed `pl_`.
 * @property-read 'standard'|'donation'|'event'|string|null $payment_link_type What kind of link this is.
 * @property-read 'active'|'inactive'|string $status Whether the link can start new checkouts.
 * @property-read string|null $subscription_plan_id ID of the subscription plan the link sells. Absent for a link that doesn't sell a subscription.
 * @property-read string|null $updated_at RFC3339 timestamp.
 * @property-read string|null $url URL buyers open to use the link.
 */
class ExpandedPaymentLinkSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['completed_count', 'created_at', 'description', 'name', 'payment_link_id', 'payment_link_type', 'status', 'subscription_plan_id', 'updated_at', 'url'];
}

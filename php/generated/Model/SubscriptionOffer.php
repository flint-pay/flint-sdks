<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\SubscriptionIntervalOption> $billing_interval_options Offered billing interval and count pairs. Every option bills the same catalog line prices once per period; changing cadence does not scale prices.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read array<string, string> $metadata Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 * @property-read string $name Name of the offer. Buyers see it on the order lines it covers, so write it for them.
 * @property-read list<string> $product_ids Products whose active variants the offer covers, including variants added later. At most 100. Send at least one product or variant. Each product must be active and physical, digital, or a service. A variant can be in only one active offer; an overlap returns `409 ALREADY_EXISTS` naming the other offer.
 * @property-read string|null $promotion_id ID of the promotion that discounts new signups on this offer: an active promotion with forever recurrence. Null when the offer gives no discount.
 * @property-read 'active'|'inactive'|'archived'|string $status Whether new signups can use the offer. Existing subscriptions keep their signup terms whatever the offer's status.
 * @property-read list<string> $subscription_delivery_method_ids Delivery methods offered at signup. An empty array uses the store's checkout defaults. Existing subscriptions keep their selected method.
 * @property-read string $subscription_offer_id Unique identifier for this subscription offer, prefixed `soffer_`.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read list<string> $variant_ids Individual variants the offer covers. At most 100. Send at least one product or variant. A variant can be in only one active offer; an overlap returns `409 ALREADY_EXISTS` naming the other offer.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 */
class SubscriptionOffer extends \Flint\FlintObject
{
    protected const FIELDS = ['billing_interval_options', 'created_at', 'external_reference_id', 'metadata', 'name', 'product_ids', 'promotion_id', 'status', 'subscription_delivery_method_ids', 'subscription_offer_id', 'updated_at', 'variant_ids', 'version'];
    protected const TYPES = [
        'billing_interval_options' => [\Flint\Model\SubscriptionIntervalOption::class],
        'metadata' => ['*' => null],
    ] + parent::TYPES;
}

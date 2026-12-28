<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'active'|'inactive'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   product_id?: string, // Offers that cover this product, directly or through any of its variants.
 *   variant_id?: string, // Offers that cover this variant, directly or through its product. With `status=active`, at most one offer matches.
 *   query?: string, // Case-insensitive search over name, subscription_offer_id, and external_reference_id.
 *   external_reference_id?: string, // Exact-match filter on the caller-owned external reference ID.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 *   sort_by?: 'created_at'|'updated_at'|'name', // Field to sort by. Defaults to created_at; ties are broken by subscription_offer_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 * }
 * @phpstan-type SubscriptionIntervalOptionInput array{
 *   billing_interval: 'daily'|'weekly'|'monthly'|'yearly', // Unit of the billing period. Together with billing_interval_count it sets the period one charge covers.
 *   billing_interval_count: int, // Number of interval units per billing period, from 1 to 365. It doesn't change the price of one delivery. With a delivery cadence, it changes how many deliveries one charge covers; without one, it doesn't change the charge.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type CreateSubscriptionOfferRequest array{
 *   billing_interval_options: list<SubscriptionIntervalOptionInput>, // Offered billing interval and count pairs. Every option bills the same catalog line prices once per period; changing cadence does not scale prices.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   metadata?: MetadataInput, // Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name: string, // Name of the offer. Buyers see it on the order lines it covers, so write it for them. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   product_ids?: list<string>, // Products whose active variants the offer covers, including variants added later. At most 100. Send at least one product or variant. Each product must be active and physical, digital, or a service. A variant can be in only one active offer; an overlap returns `409 ALREADY_EXISTS` naming the other offer.
 *   promotion_id?: string|null, // An active promotion with forever recurrence. On PATCH, null removes the discount for new signups; omission keeps it.
 *   status?: 'active'|'inactive', // Use active or inactive. Archive the offer with DELETE.
 *   subscription_delivery_method_ids?: list<string>, // Delivery methods offered at signup. An empty array uses the store's checkout defaults. Existing subscriptions keep their selected method.
 *   variant_ids?: list<string>, // Individual variants the offer covers. At most 100. Send at least one product or variant. A variant can be in only one active offer; an overlap returns `409 ALREADY_EXISTS` naming the other offer.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Resource version last read by the caller. Refuses the deletion if the offer has changed.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdateSubscriptionOfferRequest array{
 *   billing_interval_options?: list<SubscriptionIntervalOptionInput>, // Offered billing interval and count pairs. Every option bills the same catalog line prices once per period; changing cadence does not scale prices.
 *   expected_version?: int, // The version read before editing. A mismatch returns VERSION_CONFLICT.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Omission leaves this field unchanged. Null clears it.
 *   metadata?: MetadataPatchInput|null, // Caller-owned metadata. Omit this field to leave metadata unchanged. Send an object to merge by key, set a key to null to remove it, or set metadata to null to clear all caller-owned metadata. An empty object makes no change. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API.
 *   name?: string, // Name of the offer. Buyers see it on the order lines it covers, so write it for them. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   product_ids?: list<string>, // Products whose active variants the offer covers, including variants added later. At most 100. Send at least one product or variant. Each product must be active and physical, digital, or a service. A variant can be in only one active offer; an overlap returns `409 ALREADY_EXISTS` naming the other offer.
 *   promotion_id?: string|null, // An active promotion with forever recurrence. On PATCH, null removes the discount for new signups; omission keeps it.
 *   status?: 'active'|'inactive', // Use active or inactive. Archive the offer with DELETE.
 *   subscription_delivery_method_ids?: list<string>, // Delivery methods offered at signup. An empty array uses the store's checkout defaults. Existing subscriptions keep their selected method.
 *   variant_ids?: list<string>, // Individual variants the offer covers. At most 100. Send at least one product or variant. A variant can be in only one active offer; an overlap returns `409 ALREADY_EXISTS` naming the other offer.
 * }
 */
final class SubscriptionOffers extends \Flint\Core\Service
{
    /**
     * List subscription offers
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\SubscriptionOffer>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/subscription-offers', [], $params, null);
    }

    /**
     * Create subscription offer
     *
     * @param CreateSubscriptionOfferRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\SubscriptionOffer
    {
        return $this->api->call('POST /v1/subscription-offers', [], $params, $idempotencyKey);
    }

    /**
     * Archive subscription offer
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $subscriptionOfferId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\SubscriptionOffer
    {
        return $this->api->call('DELETE /v1/subscription-offers/{subscription_offer_id}', [$subscriptionOfferId], $params, $idempotencyKey);
    }

    /**
     * Get subscription offer
     *
     * @throws \Flint\FlintException
     */
    public function get(string $subscriptionOfferId): \Flint\Model\SubscriptionOffer
    {
        return $this->api->call('GET /v1/subscription-offers/{subscription_offer_id}', [$subscriptionOfferId], null, null);
    }

    /**
     * Update subscription offer
     *
     * @param UpdateSubscriptionOfferRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $subscriptionOfferId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\SubscriptionOffer
    {
        return $this->api->call('PATCH /v1/subscription-offers/{subscription_offer_id}', [$subscriptionOfferId], $params, $idempotencyKey);
    }
}

<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'active'|'inactive'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   customer_segment?: string, // Exact match on a Customer.segment label assigned to this price list.
 *   external_reference_id?: string, // Exact match on the caller-owned external reference ID.
 *   query?: string, // Search across price list ID, name, and external reference ID. Text fields match any part of the value, and %, _ and \ are ordinary characters, not wildcards. IDs match from the start and need the type prefix, such as prl_01.
 *   sort_by?: 'created_at'|'updated_at'|'name', // Field to sort by. Defaults to created_at; ties are broken by price_list_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 * }
 * @phpstan-type MetadataInput array<string, string>
 * @phpstan-type CreatePriceListRequest array{
 *   currency: string, // Currency of all list prices, as an uppercase ISO 4217 code. Must match the catalog currency; currently only USD is supported. Cannot be changed after creation.
 *   customer_segments?: list<string>, // Customer.segment labels to assign, at most 20. Each label can belong to only one unarchived list, including inactive lists. Omit or send [] for no segment assignments.
 *   external_reference_id?: string, // Caller-owned identifier for this resource in an external system.
 *   metadata?: MetadataInput, // Caller-owned metadata to store on this price list.
 *   name: string, // Name used to identify the price list. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   status?: 'active'|'inactive', // Initial availability. Inactive lists remain assignable but do not provide prices.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Version last read by the caller.
 * }
 * @phpstan-type MetadataPatchInput array<string, string|null>
 * @phpstan-type UpdatePriceListRequest array{
 *   customer_segments?: list<string>, // Complete set of Customer.segment labels to assign, at most 20. Each label can belong to only one unarchived list, including inactive lists. On PATCH, omission preserves the set and [] clears it. Include expected_version whenever customer_segments is supplied.
 *   expected_version?: int, // Aggregate version last read. Required when customer_segments is present. A mismatch returns VERSION_CONFLICT without changing the list.
 *   external_reference_id?: string|null, // Caller-owned identifier for this resource in an external system. Omit to keep it unchanged; send null to clear it.
 *   metadata?: MetadataPatchInput|null, // Metadata patch. Omit to keep metadata unchanged; send null to clear all metadata.
 *   name?: string, // Name used to identify the price list. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   status?: 'active'|'inactive', // Set active or inactive. To archive a price list, use DELETE /v1/price-lists/{price_list_id}.
 * }
 * @phpstan-type ListPricesParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   variant_id?: string, // Exact match on the priced variant ID.
 *   product_id?: string, // Exact match on the product owning the priced variant.
 *   sort_by?: 'created_at'|'updated_at', // Field to sort by. Defaults to created_at; ties are broken by price_list_price_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 * }
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type QuantityPriceBreakRequestInput array{
 *   minimum_quantity: int, // Minimum whole-number quantity on one line for this price to apply; fractional quantities are not supported. Must strictly increase between entries.
 *   unit_price_money: Money, // Net unit price in the base unit price's currency. Must be below the preceding price, starting with the base unit price. Variant schedules require a positive price. Customer price list schedules can use zero.
 * }
 * @phpstan-type PriceListPriceInput array{
 *   quantity_price_breaks?: list<QuantityPriceBreakRequestInput>, // Complete quantity schedule, up to 10 breaks. Omit or send [] for no quantity breaks. Each price must be lower than the preceding one.
 *   unit_price_money: Money, // Base net unit price in the price list's currency. Use zero for a free line.
 *   variant_id: string, // Product variant to price. Bundles and gift cards are refused.
 * }
 * @phpstan-type CreatePriceListPricesRequest array{
 *   expected_price_list_version?: int, // Price list aggregate version last read. A mismatch rejects the entire batch.
 *   on_variant_conflict?: 'return_existing'|'update', // Behavior when the list already prices a variant.
 *   prices: list<PriceListPriceInput>, // Between 1 and 500 variant prices. A price list holds at most 10,000 prices.
 * }
 * @phpstan-type DeletePriceParams array{
 *   expected_version?: int, // Version last read by the caller.
 * }
 * @phpstan-type UpdatePriceListPriceRequest array{
 *   expected_version?: int, // Version of this child price last read. Required when quantity_price_breaks is present. A mismatch returns VERSION_CONFLICT.
 *   quantity_price_breaks?: list<QuantityPriceBreakRequestInput>, // Replace the complete quantity schedule. Omit to preserve it; send [] to clear it. The resulting complete schedule must remain valid. Include expected_version whenever quantity_price_breaks is supplied.
 *   unit_price_money?: Money, // New base net unit price in the list's currency. Use zero for a free line. The resulting complete schedule must remain valid.
 * }
 */
final class PriceLists extends \Flint\Core\Service
{
    /**
     * List price lists
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\PriceList>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/price-lists', [], $params, null);
    }

    /**
     * Create price list
     *
     * @param CreatePriceListRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\PriceList
    {
        return $this->api->call('POST /v1/price-lists', [], $params, $idempotencyKey);
    }

    /**
     * Archive price list
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $priceListId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\PriceList
    {
        return $this->api->call('DELETE /v1/price-lists/{price_list_id}', [$priceListId], $params, $idempotencyKey);
    }

    /**
     * Get price list
     *
     * @throws \Flint\FlintException
     */
    public function get(string $priceListId): \Flint\Model\PriceList
    {
        return $this->api->call('GET /v1/price-lists/{price_list_id}', [$priceListId], null, null);
    }

    /**
     * Update price list
     *
     * @param UpdatePriceListRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $priceListId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\PriceList
    {
        return $this->api->call('PATCH /v1/price-lists/{price_list_id}', [$priceListId], $params, $idempotencyKey);
    }

    /**
     * List price list prices
     *
     * @param ListPricesParams $params
     * @return \Flint\Page<\Flint\Model\PriceListPrice>
     * @throws \Flint\FlintException
     */
    public function listPrices(string $priceListId, #[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/price-lists/{price_list_id}/prices', [$priceListId], $params, null);
    }

    /**
     * Add price list prices
     *
     * @param CreatePriceListPricesRequest $params
     * @throws \Flint\FlintException
     */
    public function createPrices(string $priceListId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\CreatePriceListPricesResult
    {
        return $this->api->call('POST /v1/price-lists/{price_list_id}/prices', [$priceListId], $params, $idempotencyKey);
    }

    /**
     * Remove price list price
     *
     * @param DeletePriceParams $params
     * @throws \Flint\FlintException
     */
    public function deletePrice(string $priceListId, string $priceListPriceId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\PriceList
    {
        return $this->api->call('DELETE /v1/price-lists/{price_list_id}/prices/{price_list_price_id}', [$priceListId, $priceListPriceId], $params, $idempotencyKey);
    }

    /**
     * Get price list price
     *
     * @throws \Flint\FlintException
     */
    public function getPrice(string $priceListId, string $priceListPriceId): \Flint\Model\PriceListPrice
    {
        return $this->api->call('GET /v1/price-lists/{price_list_id}/prices/{price_list_price_id}', [$priceListId, $priceListPriceId], null, null);
    }

    /**
     * Update price list price
     *
     * @param UpdatePriceListPriceRequest $params
     * @throws \Flint\FlintException
     */
    public function updatePrice(string $priceListId, string $priceListPriceId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\PriceListPrice
    {
        return $this->api->call('PATCH /v1/price-lists/{price_list_id}/prices/{price_list_price_id}', [$priceListId, $priceListPriceId], $params, $idempotencyKey);
    }
}

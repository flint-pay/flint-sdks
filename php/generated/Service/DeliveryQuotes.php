<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   checkout_session_id?: string, // Filter by checkout session. Required with a checkout credential, and must be the credential's own checkout session.
 *   order_id?: string, // Filter by order.
 *   status?: list<'active'|'consumed'|'stale'|'expired'|'revoked'>, // Filter by lifecycle status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   evaluation_status?: list<'complete'|'incomplete'|'degraded'>, // Filter by evaluation status. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 * }
 * @phpstan-type DeliveryAddressInput array{
 *   city?: string, // Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   country?: string, // ISO 3166-1 alpha-2 country code.
 *   line1?: string, // Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   line2?: string, // Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   postal_code?: string, // Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters.
 *   state?: string, // State, province, or region. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. State conditions read it as a subdivision of the address's country: send its code with or without the country prefix, such as NY or US-NY. In the US and Canada, the English name, such as New York, also matches. US addresses also accept the USPS military codes AA, AE, and AP. If the address country is listed by a state condition but state names no subdivision of that country, the condition cannot be decided: the method or rate is left out as cannot_calculate (invalid_buyer_input).
 * }
 * @phpstan-type DeliveryCoordinateInput array{
 *   latitude: int|float, // Latitude in degrees, from -90 to 90.
 *   longitude: int|float, // Longitude in degrees, from -180 to 180.
 * }
 * @phpstan-type DeliveryBuyerLocationInputAddress array{
 *   address: DeliveryAddressInput, // The buyer location as an address. Set only when `type` is `address`.
 *   coordinate?: DeliveryCoordinateInput, // The buyer location as a coordinate. Set only when `type` is `coordinate`.
 *   type: 'address', // Whether the buyer location is an address or a coordinate.
 * }
 * @phpstan-type DeliveryBuyerLocationInputCoordinate array{
 *   address?: DeliveryAddressInput, // The buyer location as an address. Set only when `type` is `address`.
 *   coordinate: DeliveryCoordinateInput, // The buyer location as a coordinate. Set only when `type` is `coordinate`.
 *   type: 'coordinate', // Whether the buyer location is an address or a coordinate.
 * }
 * @phpstan-type DeliveryBuyerLocationInput DeliveryBuyerLocationInputAddress|DeliveryBuyerLocationInputCoordinate
 * @phpstan-type DeliveryInventoryAssignmentRequest array{
 *   demand_key: string, // Key of the inventory demand this assignment serves.
 *   inventory_item_id: string, // ID of the inventory item assigned.
 *   location_id: string, // ID of the Location the stock is assigned from.
 *   quantity: int, // Whole-number quantity; fractional quantities are not supported.
 * }
 * @phpstan-type Money array{
 *   amount: int, // Amount in the currency's minor unit, such as cents for USD.
 *   currency: string, // Three-letter uppercase ISO 4217 currency code for this amount, such as USD.
 * }
 * @phpstan-type DeliveryWindowRequest array{
 *   amount_money: Money, // Price of delivery in this window.
 *   delivery_window_id: string, // ID of this window. The buyer sends it to choose the window.
 *   end_at: string|\DateTimeInterface, // End of this delivery window.
 *   expires_at: string|\DateTimeInterface, // Last moment a delivery selection can lock this window's price. It must be later than the evaluation time and no later than the outcome's selection_guarantee_expires_at.
 *   start_at: string|\DateTimeInterface, // Start of this delivery window.
 * }
 * @phpstan-type CallerSuppliedDeliveryOutcomeRequestAvailable array{
 *   amount_money: Money, // Price of the delivery. Send it with type `available`.
 *   expires_at: string|\DateTimeInterface, // Last moment this rate can be offered in the quote. It must be later than the evaluation time plus the method's minimum_option_lifetime_seconds and no later than the quote's expires_at. Send it with type available.
 *   merchant_reference?: string, // Your private reference for this rate, up to 500 characters, with no leading or trailing spaces. Flint stores it with the buyer's selection and never shows it to buyers.
 *   offered_windows?: list<DeliveryWindowRequest>, // Delivery windows the buyer can choose from. Send either `offered_windows` or both `window_start_at` and `window_end_at` with type `available`.
 *   selection_guarantee_expires_at: string|\DateTimeInterface, // Last moment a delivery selection can lock this rate for payment. It must be at or after expires_at. Send it with type available.
 *   service_level?: string, // Buyer-visible service level of the rate. Send it with type `available`.
 *   type: 'available', // Whether the method has a rate, is unavailable, or could not be priced.
 *   window_end_at?: string|\DateTimeInterface, // End of the delivery window for this rate. When present, send it with window_start_at, including when offered_windows is supplied. Send it only with type available.
 *   window_start_at?: string|\DateTimeInterface, // Start of the delivery window for this rate. When present, send it with window_end_at, including when offered_windows is supplied. Send it only with type available.
 * }
 * @phpstan-type CallerSuppliedDeliveryOutcomeRequestUnavailable array{
 *   merchant_reference?: string, // Your private reference for this rate, up to 500 characters, with no leading or trailing spaces. Flint stores it with the buyer's selection and never shows it to buyers.
 *   type: 'unavailable', // Whether the method has a rate, is unavailable, or could not be priced.
 *   unavailable_reason: 'destination_not_served'|'pickup_unavailable'|'no_window_available'|'eligibility_no_match'|'pricing_unavailable'|'inventory_unavailable', // Why the method is unavailable and the action that can make it eligible. - `destination_not_served`: Use a destination covered by this method or choose another method. - `pickup_unavailable`: Choose an available pickup method or location. - `no_window_available`: Choose another offered window or a method with availability for the requested time. - `eligibility_no_match`: Inspect eligibility_mismatches, then change the relevant buyer facts or method eligibility rule. - `pricing_unavailable`: Add or activate a matching rate, or provide the required caller-supplied price. - `inventory_unavailable`: The origin or pickup location cannot supply the requested inventory. Reduce the quantity, replenish inventory, or choose another origin or method.
 * }
 * @phpstan-type CallerSuppliedDeliveryOutcomeRequestCannotCalculate array{
 *   failure_category: 'dependency_failure'|'timeout'|'malformed_response'|'pricing_failure'|'schedule_failure'|'geography_failure'|'routing_failure'|'address_verification_failed'|'address_could_not_be_verified', // Why Flint could not calculate the method and the action that can make calculation succeed. - `dependency_failure`: Retry after the dependent service recovers. - `timeout`: Retry after the timed-out dependency recovers. - `malformed_response`: Fix the callback response so it matches the documented response schema, then retry. - `pricing_failure`: Fix the method pricing configuration or matching rate, then retry. - `schedule_failure`: Fix the method schedule, timezone, or requested window, then retry. - `geography_failure`: Fix the destination, origin, or geographic configuration, then retry. - `routing_failure`: Fix inventory routing or origin assignment, then retry. - `address_verification_failed`: Correct the address fields rejected by verification, then retry. - `address_could_not_be_verified`: Confirm or correct the address, or retry when address verification is available.
 *   merchant_reference?: string, // Your private reference for this rate, up to 500 characters, with no leading or trailing spaces. Flint stores it with the buyer's selection and never shows it to buyers.
 *   retryable: bool, // Whether trying again later can succeed. Send it with type `cannot_calculate`.
 *   type: 'cannot_calculate', // Whether the method has a rate, is unavailable, or could not be priced.
 * }
 * @phpstan-type CallerSuppliedDeliveryOutcomeRequest CallerSuppliedDeliveryOutcomeRequestAvailable|CallerSuppliedDeliveryOutcomeRequestUnavailable|CallerSuppliedDeliveryOutcomeRequestCannotCalculate
 * @phpstan-type CallerSuppliedDeliveryMethodResultRequest array{
 *   delivery_choice_group_id: string, // Choice group the outcome is for.
 *   delivery_method_revision_id: string, // Revision of the delivery method the outcome is for.
 *   outcome: CallerSuppliedDeliveryOutcomeRequest, // Rate your integration supplies for this method and choice group.
 * }
 * @phpstan-type CreateCheckoutDeliveryQuoteRequest array{
 *   basis_delivery_quote_id?: string, // ID of an earlier delivery quote for this checkout session to price from again, such as to add caller-supplied rates.
 *   buyer_location?: DeliveryBuyerLocationInput, // Buyer location used to evaluate pickup and local delivery. Send it when a method needs it.
 *   checkout_session_id: string, // Checkout session to quote. With a checkout credential, this must be the credential's own checkout session; any other ID is refused as not found.
 *   destination_address?: DeliveryAddressInput, // Address used to price shipment or local delivery. Partial is fine: send what the buyer has entered, at least country. A selection that sends destination_address must send a complete address; a selection that omits it keeps this partial address, and its input_requirements lists missing members that must be supplied before payment.
 *   expected_delivery_selection_id?: string|null, // Optional assertion on CheckoutSession.delivery.delivery_selection_id. Omit to make no assertion, send null to assert that no selection exists, or send an ID to assert that it is current.
 *   inventory_assignments?: list<DeliveryInventoryAssignmentRequest>, // Locations your integration assigns stock from. The assignments for an inventory demand together cover its quantity, and a demand can have several.
 *   inventory_reservation_ids?: list<string>, // Requires a merchant credential with delivery-write scope. Merchant-created cart reservations to credit when routing this quote, without changing their holds. Pass the same IDs when creating the delivery selection to adopt matching held units. At most 100 unique IDs. Explicit IDs, including an empty array, replace the session binding for this request. When omitted, both merchant and buyer requests use eligible session-bound holds; ineligible bound holds are silently skipped. First adopter wins when sessions share a hold. Ineligible explicit IDs are refused as not found.
 *   method_results?: list<CallerSuppliedDeliveryMethodResultRequest>, // Rates your integration supplies for methods with caller-supplied pricing.
 *   pickup_location_id?: string, // ID of the Location at which to price pickup methods.
 *   tier_key?: int, // Caller-defined nonnegative lookup key used by methods whose tiered pricing basis is caller.tier_key. Merchant authentication is required.
 * }
 */
final class DeliveryQuotes extends \Flint\Core\Service
{
    /**
     * List delivery quotes
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\DeliveryQuote>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/delivery-quotes', [], $params, null);
    }

    /**
     * Create delivery quote
     *
     * @param CreateCheckoutDeliveryQuoteRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\DeliveryQuote
    {
        return $this->api->call('POST /v1/delivery-quotes', [], $params, $idempotencyKey);
    }

    /**
     * Retrieve delivery quote
     *
     * @throws \Flint\FlintException
     */
    public function get(string $deliveryQuoteId): \Flint\Model\DeliveryQuote
    {
        return $this->api->call('GET /v1/delivery-quotes/{delivery_quote_id}', [$deliveryQuoteId], null, null);
    }
}

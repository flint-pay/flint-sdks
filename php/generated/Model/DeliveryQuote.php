<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $basis_delivery_quote_id The earlier delivery quote this quote was priced from. Omitted when it was not priced from one.
 * @property-read string|null $basis_delivery_selection_id The delivery selection this quote was priced from. Omitted when it was not priced from one.
 * @property-read \Flint\Model\DeliveryBuyerLocationResourceAddress|\Flint\Model\DeliveryBuyerLocationResourceCoordinate|null $buyer_location Omitted for a checkout session credential that doesn't act for the customer the buyer verified.
 * @property-read list<'address_required'|'address_incomplete'|'address_needs_review'|'country_not_served'|'outside_delivery_area'|'no_pickup_location_nearby'|'out_of_stock'|'unavailable_for_these_items'|'temporarily_unavailable'|string> $buyer_reasons Buyer-safe reasons a choice group has no available option. Groups with an available option contribute no reasons. Merchant configuration details are never included.
 * @property-read string|null $checkout_session_id Always present with an API key or dashboard credential.
 * @property-read list<\Flint\Model\DeliveryQuoteChoiceGroupResource> $choice_groups Groups of order items that each choose their own delivery option.
 * @property-read string $created_at When Flint created this quote.
 * @property-read string $delivery_quote_id Unique identifier for this delivery quote, prefixed `dqt_`.
 * @property-read string|null $delivery_revocation_id The delivery revocation that revoked this quote. `null` when no revocation applies.
 * @property-read \Flint\Model\Address|null $destination_address Omitted for a checkout session credential that doesn't act for the customer the buyer verified.
 * @property-read string $evaluated_at Time Flint priced this quote.
 * @property-read 'complete'|'incomplete'|'degraded'|string $evaluation_status How completely Flint evaluated the candidate delivery methods.
 * @property-read string $expires_at Authoritative expiry for this quote: 24 hours when every method uses fixed, tiered, or rate_table pricing, and at most 15 minutes otherwise. For a cart with tracked inventory and no calculated pricing method, the quote lasts up to 5 minutes. Read this value from every response.
 * @property-read list<\Flint\Model\DeliveryInputRequirement> $input_requirements Inputs the delivery methods need. A quote requirement, such as the destination address, is input a method needs before Flint can price it. A selection requirement is input a delivery selection needs before payment, such as a recipient field or delivery window an option requires. A method that waits on the buyer's address or store, or on an address the buyer must correct, already lists the recipient fields it requires. Those requirements name the method's choice group and have no delivery_option_ids.
 * @property-read list<string>|null $inventory_reservation_ids The cart reservation IDs the merchant supplied for routing credit. Omitted from checkout-credential responses; reservation quantities and details are never included.
 * @property-read list<\Flint\Model\DeliveryMerchantDiagnostic>|null $merchant_diagnostics Always present with an API key or dashboard credential.
 * @property-read list<\Flint\Model\DeliveryQuoteMethodResource>|null $methods Delivery methods evaluated for this quote.
 * @property-read string|null $order_id Always present with an API key or dashboard credential.
 * @property-read list<\Flint\Model\DeliveryPendingCallerRateRequest>|null $pending_caller_rate_requests Delivery methods that wait for your integration to supply a rate. Supply them with `method_results` in a new quote.
 * @property-read 'unsafe_configuration'|'location_unavailable'|'credential_compromise'|'legal_requirement'|'other'|string|null $revocation_reason Why the quote was revoked: the reason on the delivery revocation that fenced a dependency this quote used. Present when status is revoked.
 * @property-read string|null $revoked_at Time the quote was revoked. Omitted until a delivery revocation revokes it.
 * @property-read bool $selection_required Whether the buyer must choose a delivery option before paying.
 * @property-read 'checkout_changed'|'selection_changed'|'eligibility_changed'|'inventory_changed'|'authority_changed'|'superseded_by_priced_quote'|string|null $stale_reason Why this quote can no longer be used. Request a new quote. Omitted unless `status` is `stale`.
 * @property-read 'active'|'consumed'|'stale'|'expired'|'revoked'|string $status Whether the quote can be selected now, derived from the current checkout or renewal order on every read.
 * @property-read string|null $superseded_by_delivery_quote_id The priced delivery quote that replaced this quote. Its basis_delivery_quote_id names this quote.
 */
class DeliveryQuote extends \Flint\FlintObject
{
    protected const FIELDS = ['basis_delivery_quote_id', 'basis_delivery_selection_id', 'buyer_location', 'buyer_reasons', 'checkout_session_id', 'choice_groups', 'created_at', 'delivery_quote_id', 'delivery_revocation_id', 'destination_address', 'evaluated_at', 'evaluation_status', 'expires_at', 'input_requirements', 'inventory_reservation_ids', 'merchant_diagnostics', 'methods', 'order_id', 'pending_caller_rate_requests', 'revocation_reason', 'revoked_at', 'selection_required', 'stale_reason', 'status', 'superseded_by_delivery_quote_id'];
    protected const TYPES = [
        'buyer_location' => ['type' => ['address' => \Flint\Model\DeliveryBuyerLocationResourceAddress::class, 'coordinate' => \Flint\Model\DeliveryBuyerLocationResourceCoordinate::class]],
        'choice_groups' => [\Flint\Model\DeliveryQuoteChoiceGroupResource::class],
        'destination_address' => \Flint\Model\Address::class,
        'input_requirements' => [\Flint\Model\DeliveryInputRequirement::class],
        'merchant_diagnostics' => [\Flint\Model\DeliveryMerchantDiagnostic::class],
        'methods' => [\Flint\Model\DeliveryQuoteMethodResource::class],
        'pending_caller_rate_requests' => [\Flint\Model\DeliveryPendingCallerRateRequest::class],
    ] + parent::TYPES;
}

<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $basis_delivery_quote_id
 * @property-read string $basis_delivery_selection_id
 * @property-read DeliveryBuyerLocationResourceInput|array<array-key, mixed>|\stdClass $buyer_location
 * @property-read list<string> $buyer_reasons
 * @property-read string $checkout_session_id
 * @property-read list<DeliveryQuoteChoiceGroupResourceInput|array<array-key, mixed>|\stdClass> $choice_groups
 * @property-read string|\DateTimeInterface $created_at
 * @property-read string $delivery_quote_id
 * @property-read string|null $delivery_revocation_id
 * @property-read AddressInput|array<array-key, mixed>|\stdClass $destination_address
 * @property-read string|\DateTimeInterface $evaluated_at
 * @property-read string $evaluation_status
 * @property-read string|\DateTimeInterface $expires_at
 * @property-read list<DeliveryInputRequirementInput|array<array-key, mixed>|\stdClass> $input_requirements
 * @property-read list<string> $inventory_reservation_ids
 * @property-read bool $inventory_unavailable
 * @property-read list<DeliveryMerchantDiagnosticInput|array<array-key, mixed>|\stdClass> $merchant_diagnostics
 * @property-read list<DeliveryQuoteMethodResourceInput|array<array-key, mixed>|\stdClass> $methods
 * @property-read string $order_id
 * @property-read list<DeliveryPendingCallerRateRequestInput|array<array-key, mixed>|\stdClass> $pending_caller_rate_requests
 * @property-read string $revocation_reason
 * @property-read string|\DateTimeInterface $revoked_at
 * @property-read bool $selection_required
 * @property-read string $stale_reason
 * @property-read string $status
 * @property-read string $superseded_by_delivery_quote_id
 * Presence-aware input; omitted fields throw when accessed. */
final class DeliveryQuoteInput extends Model {
    /** @param array{'basis_delivery_quote_id'?: string, 'basis_delivery_selection_id'?: string, 'buyer_location'?: DeliveryBuyerLocationResourceInput|array<array-key, mixed>|\stdClass, 'buyer_reasons': list<string>, 'checkout_session_id'?: string, 'choice_groups': list<DeliveryQuoteChoiceGroupResourceInput|array<array-key, mixed>|\stdClass>, 'created_at': string|\DateTimeInterface, 'delivery_quote_id': string, 'delivery_revocation_id': string|null, 'destination_address'?: AddressInput|array<array-key, mixed>|\stdClass, 'evaluated_at': string|\DateTimeInterface, 'evaluation_status': string, 'expires_at': string|\DateTimeInterface, 'input_requirements': list<DeliveryInputRequirementInput|array<array-key, mixed>|\stdClass>, 'inventory_reservation_ids'?: list<string>, 'inventory_unavailable'?: bool, 'merchant_diagnostics'?: list<DeliveryMerchantDiagnosticInput|array<array-key, mixed>|\stdClass>, 'methods'?: list<DeliveryQuoteMethodResourceInput|array<array-key, mixed>|\stdClass>, 'order_id'?: string, 'pending_caller_rate_requests'?: list<DeliveryPendingCallerRateRequestInput|array<array-key, mixed>|\stdClass>, 'revocation_reason'?: string, 'revoked_at'?: string|\DateTimeInterface, 'selection_required': bool, 'stale_reason'?: string, 'status': string, 'superseded_by_delivery_quote_id'?: string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('DeliveryQuoteInput')); }
    /** The earlier delivery quote this quote was priced from. Omitted when it was not priced from one. Example: "dqt_01KEZF7C009EB1AVCDJBN4BBVV".
     * @return string
     * @throws SdkError When basis_delivery_quote_id is omitted; use hasBasisDeliveryQuoteId() or valueOrDefault().
     */
    public function getBasisDeliveryQuoteId(): string { return $this->get('basis_delivery_quote_id'); }
    public function hasBasisDeliveryQuoteId(): bool { return $this->has('basis_delivery_quote_id'); }
    /** The delivery selection this quote was priced from. Omitted when it was not priced from one. Example: "dsel_01KEZF7C00QC35XBXVXQSCEB2D".
     * @return string
     * @throws SdkError When basis_delivery_selection_id is omitted; use hasBasisDeliverySelectionId() or valueOrDefault().
     */
    public function getBasisDeliverySelectionId(): string { return $this->get('basis_delivery_selection_id'); }
    public function hasBasisDeliverySelectionId(): bool { return $this->has('basis_delivery_selection_id'); }
    /** Omitted for a checkout session credential that doesn't act for the customer the buyer verified. The normalized buyer address or coordinate used for this quote.
     * @return DeliveryBuyerLocationResourceInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When buyer_location is omitted; use hasBuyerLocation() or valueOrDefault().
     */
    public function getBuyerLocation(): mixed { return $this->get('buyer_location'); }
    public function hasBuyerLocation(): bool { return $this->has('buyer_location'); }
    /** Buyer-safe reasons a choice group has no available option. Groups with an available option contribute no reasons. Merchant configuration details are never included. [] enum: "address_required", "address_incomplete", "address_needs_review", "country_not_served", "outside_delivery_area", "no_pickup_location_nearby", "unavailable_for_these_items", "temporarily_unavailable", "out_of_stock". [] (Value): string.  Value enum: "address_required", "address_incomplete", "address_needs_review", "country_not_served", "outside_delivery_area", "no_pickup_location_nearby", "unavailable_for_these_items", "temporarily_unavailable", "out_of_stock".
     * @return list<string>
     * @throws SdkError When buyer_reasons is omitted; use hasBuyerReasons() or valueOrDefault().
     */
    public function getBuyerReasons(): array { return $this->get('buyer_reasons'); }
    public function hasBuyerReasons(): bool { return $this->has('buyer_reasons'); }
    /** Always present with an API key or dashboard credential. Example: "cs_01KEZF7C004JRWFW43H037MQRN".
     * @return string
     * @throws SdkError When checkout_session_id is omitted; use hasCheckoutSessionId() or valueOrDefault().
     */
    public function getCheckoutSessionId(): string { return $this->get('checkout_session_id'); }
    public function hasCheckoutSessionId(): bool { return $this->has('checkout_session_id'); }
    /** Groups of order items that each choose their own delivery option. [] (Value): {@see DeliveryQuoteChoiceGroupResourceInput}. One group of order items in a delivery quote, with the delivery options the buyer can choose, its availability status, and any input still needed.
     * @return list<DeliveryQuoteChoiceGroupResourceInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When choice_groups is omitted; use hasChoiceGroups() or valueOrDefault().
     */
    public function getChoiceGroups(): array { return $this->get('choice_groups'); }
    public function hasChoiceGroups(): bool { return $this->has('choice_groups'); }
    /** When Flint created this quote. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When created_at is omitted; use hasCreatedAt() or valueOrDefault().
     */
    public function getCreatedAt(): string|\DateTimeInterface { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** Unique identifier for this delivery quote, prefixed `dqt_`. Example: "dqt_01KEZF7C009EB1AVCDJBN4BBVV".
     * @return string
     * @throws SdkError When delivery_quote_id is omitted; use hasDeliveryQuoteId() or valueOrDefault().
     */
    public function getDeliveryQuoteId(): string { return $this->get('delivery_quote_id'); }
    public function hasDeliveryQuoteId(): bool { return $this->has('delivery_quote_id'); }
    /** The delivery revocation that revoked this quote. `null` when no revocation applies. Example: "drev_01KEZF7C007Q141XJ28YAAC87B".
     * @return string|null
     * @throws SdkError When delivery_revocation_id is omitted; use hasDeliveryRevocationId() or valueOrDefault().
     */
    public function getDeliveryRevocationId(): string|null { return $this->get('delivery_revocation_id'); }
    public function hasDeliveryRevocationId(): bool { return $this->has('delivery_revocation_id'); }
    /** Omitted for a checkout session credential that doesn't act for the customer the buyer verified. A postal address. Every address has country. Addresses Flint checked as complete (customer and saved addresses, merchant, location, invoice, order delivery destination, tax identity, fulfillment recipient and pickup addresses) always have line1 and city, and US ones always have state and postal_code. Delivery quote destinations, buyer locations and postal-code tax locations hold only what was provided, such as postal_code and country.
     * @return AddressInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When destination_address is omitted; use hasDestinationAddress() or valueOrDefault().
     */
    public function getDestinationAddress(): mixed { return $this->get('destination_address'); }
    public function hasDestinationAddress(): bool { return $this->has('destination_address'); }
    /** Time Flint priced this quote. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When evaluated_at is omitted; use hasEvaluatedAt() or valueOrDefault().
     */
    public function getEvaluatedAt(): string|\DateTimeInterface { return $this->get('evaluated_at'); }
    public function hasEvaluatedAt(): bool { return $this->has('evaluated_at'); }
    /** How completely Flint evaluated the candidate delivery methods. Value enum: "complete", "incomplete", "degraded".
     * @return string
     * @throws SdkError When evaluation_status is omitted; use hasEvaluationStatus() or valueOrDefault().
     */
    public function getEvaluationStatus(): string { return $this->get('evaluation_status'); }
    public function hasEvaluationStatus(): bool { return $this->has('evaluation_status'); }
    /** Authoritative expiry for this quote: 24 hours when every method uses fixed, tiered, or rate_table pricing, and at most 15 minutes otherwise. For a cart with tracked inventory and no calculated pricing method, the quote lasts up to 5 minutes. Read this value from every response. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When expires_at is omitted; use hasExpiresAt() or valueOrDefault().
     */
    public function getExpiresAt(): string|\DateTimeInterface { return $this->get('expires_at'); }
    public function hasExpiresAt(): bool { return $this->has('expires_at'); }
    /** Inputs the delivery methods need. A quote requirement, such as the destination address, is input a method needs before Flint can price it. A selection requirement is input a delivery selection needs before payment, such as a recipient field or delivery window an option requires. A method that waits on the buyer's address or store, or on an address the buyer must correct, already lists the recipient fields it requires. Those requirements name the method's choice group and have no delivery_option_ids. [] (Value): {@see DeliveryInputRequirementInput}. An input a delivery method needs, such as an address field or time window, with its `field_path`, purpose, and constraint.
     * @return list<DeliveryInputRequirementInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When input_requirements is omitted; use hasInputRequirements() or valueOrDefault().
     */
    public function getInputRequirements(): array { return $this->get('input_requirements'); }
    public function hasInputRequirements(): bool { return $this->has('input_requirements'); }
    /** The cart reservation IDs the merchant supplied for routing credit. Omitted from checkout-credential responses; reservation quantities and details are never included. [] (Value): string. Example: "invr_01KEZF7C0041ENRR0C2NF3AP12".
     * @return list<string>
     * @throws SdkError When inventory_reservation_ids is omitted; use hasInventoryReservationIds() or valueOrDefault().
     */
    public function getInventoryReservationIds(): array { return $this->get('inventory_reservation_ids'); }
    public function hasInventoryReservationIds(): bool { return $this->has('inventory_reservation_ids'); }
    /** True when a required delivery group has no option and a candidate lacks the requested stock.
     * @return bool
     * @throws SdkError When inventory_unavailable is omitted; use hasInventoryUnavailable() or valueOrDefault().
     */
    public function getInventoryUnavailable(): bool { return $this->get('inventory_unavailable'); }
    public function hasInventoryUnavailable(): bool { return $this->has('inventory_unavailable'); }
    /** Always present with an API key or dashboard credential. [] (Value): {@see DeliveryMerchantDiagnosticInput}. A merchant-only diagnostic explaining why a delivery method produced no option, with its outcome, recommended action, and eligibility mismatches.
     * @return list<DeliveryMerchantDiagnosticInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When merchant_diagnostics is omitted; use hasMerchantDiagnostics() or valueOrDefault().
     */
    public function getMerchantDiagnostics(): array { return $this->get('merchant_diagnostics'); }
    public function hasMerchantDiagnostics(): bool { return $this->has('merchant_diagnostics'); }
    /** Delivery methods evaluated for this quote. [] (Value): {@see DeliveryQuoteMethodResourceInput}. A delivery method offered in a delivery quote, with its name, type, display position, and revision.
     * @return list<DeliveryQuoteMethodResourceInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When methods is omitted; use hasMethods() or valueOrDefault().
     */
    public function getMethods(): array { return $this->get('methods'); }
    public function hasMethods(): bool { return $this->has('methods'); }
    /** Always present with an API key or dashboard credential. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * @return string
     * @throws SdkError When order_id is omitted; use hasOrderId() or valueOrDefault().
     */
    public function getOrderId(): string { return $this->get('order_id'); }
    public function hasOrderId(): bool { return $this->has('order_id'); }
    /** Delivery methods that wait for your integration to supply a rate. Supply them with `method_results` in a new quote. [] (Value): {@see DeliveryPendingCallerRateRequestInput}. A delivery method and choice group still waiting for a caller-supplied rate on a delivery quote.
     * @return list<DeliveryPendingCallerRateRequestInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When pending_caller_rate_requests is omitted; use hasPendingCallerRateRequests() or valueOrDefault().
     */
    public function getPendingCallerRateRequests(): array { return $this->get('pending_caller_rate_requests'); }
    public function hasPendingCallerRateRequests(): bool { return $this->has('pending_caller_rate_requests'); }
    /** Why the quote was revoked: the reason on the delivery revocation that fenced a dependency this quote used. Present when status is revoked. Value enum: "unsafe_configuration", "location_unavailable", "credential_compromise", "legal_requirement", "other".
     * @return string
     * @throws SdkError When revocation_reason is omitted; use hasRevocationReason() or valueOrDefault().
     */
    public function getRevocationReason(): string { return $this->get('revocation_reason'); }
    public function hasRevocationReason(): bool { return $this->has('revocation_reason'); }
    /** Time the quote was revoked. Omitted until a delivery revocation revokes it. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When revoked_at is omitted; use hasRevokedAt() or valueOrDefault().
     */
    public function getRevokedAt(): string|\DateTimeInterface { return $this->get('revoked_at'); }
    public function hasRevokedAt(): bool { return $this->has('revoked_at'); }
    /** Whether the buyer must choose a delivery option before paying.
     * @return bool
     * @throws SdkError When selection_required is omitted; use hasSelectionRequired() or valueOrDefault().
     */
    public function getSelectionRequired(): bool { return $this->get('selection_required'); }
    public function hasSelectionRequired(): bool { return $this->has('selection_required'); }
    /** Why this quote can no longer be used. Request a new quote. Omitted unless `status` is `stale`. Value enum: "checkout_changed", "selection_changed", "eligibility_changed", "inventory_changed", "authority_changed", "superseded_by_priced_quote".
     * @return string
     * @throws SdkError When stale_reason is omitted; use hasStaleReason() or valueOrDefault().
     */
    public function getStaleReason(): string { return $this->get('stale_reason'); }
    public function hasStaleReason(): bool { return $this->has('stale_reason'); }
    /** Whether the quote can be selected now, derived from the current checkout or renewal order on every read. Value enum: "active", "consumed", "stale", "expired", "revoked".
     * @return string
     * @throws SdkError When status is omitted; use hasStatus() or valueOrDefault().
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** The priced delivery quote that replaced this quote. Its basis_delivery_quote_id names this quote. Example: "dqt_01KEZF7C009EB1AVCDJBN4BBVV".
     * @return string
     * @throws SdkError When superseded_by_delivery_quote_id is omitted; use hasSupersededByDeliveryQuoteId() or valueOrDefault().
     */
    public function getSupersededByDeliveryQuoteId(): string { return $this->get('superseded_by_delivery_quote_id'); }
    public function hasSupersededByDeliveryQuoteId(): bool { return $this->has('superseded_by_delivery_quote_id'); }
}

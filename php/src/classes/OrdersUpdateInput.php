<?php
declare(strict_types=1);
namespace Flint;
/**
 * @internal
 *
 * @property-read string $order_id
 * @property-read array{'buyer_note'?: string|null, 'catalog_price_behavior'?: string, 'customer_id'?: string, 'delivery'?: array{'delivery_method_id': string, 'destination': mixed, 'expected_amount_money'?: mixed, 'inventory_reservation_ids'?: list<string>, 'recipient'?: mixed, 'type': string}|object|null, 'delivery_destination'?: array{'address': mixed, 'recipient'?: mixed}|object|null, 'expected_version'?: int, 'external_reference_id'?: string|null, 'handover'?: array{'location_id': string, 'type': string}|object|array{'location_id': string, 'timezone'?: string, 'type': string, 'window_end_at'?: string|\DateTimeInterface, 'window_start_at'?: string|\DateTimeInterface}|object|null, 'internal_note'?: string|null, 'inventory_routing_source'?: mixed, 'metadata'?: array<array-key, string|null>|\stdClass|null, 'requested_tip'?: array{'amount_money': array{'amount': string, 'currency': string}|object, 'calculation_type': string, 'description'?: string, 'metadata'?: mixed, 'name'?: string, 'percent'?: int|float}|object|array{'amount_money'?: array{'amount': string, 'currency': string}|object, 'calculation_type': string, 'description'?: string, 'metadata'?: mixed, 'name'?: string, 'percent': int|float}|object|null, 'tax'?: mixed}|object $body
 * Presence-aware input; omitted fields throw when accessed. */
final class OrdersUpdateInput extends Model {
    /** @param array{'order_id': string, 'Flint-Merchant-Id'?: string, 'Flint-Mode'?: string, 'Flint-Sandbox-Id'?: string, 'body': array{'buyer_note'?: string|null, 'catalog_price_behavior'?: string, 'customer_id'?: string, 'delivery'?: array{'delivery_method_id': string, 'destination': mixed, 'expected_amount_money'?: mixed, 'inventory_reservation_ids'?: list<string>, 'recipient'?: mixed, 'type': string}|object|null, 'delivery_destination'?: array{'address': mixed, 'recipient'?: mixed}|object|null, 'expected_version'?: int, 'external_reference_id'?: string|null, 'handover'?: array{'location_id': string, 'type': string}|object|array{'location_id': string, 'timezone'?: string, 'type': string, 'window_end_at'?: string|\DateTimeInterface, 'window_start_at'?: string|\DateTimeInterface}|object|null, 'internal_note'?: string|null, 'inventory_routing_source'?: mixed, 'metadata'?: array<array-key, string|null>|\stdClass|null, 'requested_tip'?: array{'amount_money': array{'amount': string, 'currency': string}|object, 'calculation_type': string, 'description'?: string, 'metadata'?: mixed, 'name'?: string, 'percent'?: int|float}|object|array{'amount_money'?: array{'amount': string, 'currency': string}|object, 'calculation_type': string, 'description'?: string, 'metadata'?: mixed, 'name'?: string, 'percent': int|float}|object|null, 'tax'?: mixed}|object}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('OrdersUpdateInput')); }
    /** Flint order ID. Must be a valid ID with prefix ord_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * @return string
     * @throws SdkError When order_id is omitted; use hasOrderId() or valueOrDefault().
     */
    public function getOrderId(): string { return $this->get('order_id'); }
    public function hasOrderId(): bool { return $this->has('order_id'); }
    /** Merchant this request acts for. Required with an app-level partner app token; optional with a merchant-bound one, which it must match. Other credentials may send it only with their own merchant. pattern: ^mer_[0-9A-HJKMNP-TV-Z]{26}$.
     * @return string
     * @throws SdkError When Flint-Merchant-Id is omitted; use hasFlintMerchantId() or valueOrDefault().
     */
    public function getFlintMerchantId(): string { return $this->get('Flint-Merchant-Id'); }
    public function hasFlintMerchantId(): bool { return $this->has('Flint-Merchant-Id'); }
    /** Mode of the request context, live or test. Optional; it must match the credential's mode. Value enum: "test", "live".
     * @return string
     * @throws SdkError When Flint-Mode is omitted; use hasFlintMode() or valueOrDefault().
     */
    public function getFlintMode(): string { return $this->get('Flint-Mode'); }
    public function hasFlintMode(): bool { return $this->has('Flint-Mode'); }
    /** Sandbox of the request context in test mode. Optional; with a partner app token it must name the sandbox the merchant granted the app, and a live token can't send it. Send it in test mode so a grant moved to another sandbox can't silently change where you write. pattern: ^test_[0-9A-HJKMNP-TV-Z]{26}$.
     * @return string
     * @throws SdkError When Flint-Sandbox-Id is omitted; use hasFlintSandboxId() or valueOrDefault().
     */
    public function getFlintSandboxId(): string { return $this->get('Flint-Sandbox-Id'); }
    public function hasFlintSandboxId(): bool { return $this->has('Flint-Sandbox-Id'); }
    /** The request body for: Update order. minProperties: 1.
     * @return array{'buyer_note'?: string|null, 'catalog_price_behavior'?: string, 'customer_id'?: string, 'delivery'?: array{'delivery_method_id': string, 'destination': mixed, 'expected_amount_money'?: mixed, 'inventory_reservation_ids'?: list<string>, 'recipient'?: mixed, 'type': string}|object|null, 'delivery_destination'?: array{'address': mixed, 'recipient'?: mixed}|object|null, 'expected_version'?: int, 'external_reference_id'?: string|null, 'handover'?: array{'location_id': string, 'type': string}|object|array{'location_id': string, 'timezone'?: string, 'type': string, 'window_end_at'?: string|\DateTimeInterface, 'window_start_at'?: string|\DateTimeInterface}|object|null, 'internal_note'?: string|null, 'inventory_routing_source'?: mixed, 'metadata'?: array<array-key, string|null>|\stdClass|null, 'requested_tip'?: array{'amount_money': array{'amount': string, 'currency': string}|object, 'calculation_type': string, 'description'?: string, 'metadata'?: mixed, 'name'?: string, 'percent'?: int|float}|object|array{'amount_money'?: array{'amount': string, 'currency': string}|object, 'calculation_type': string, 'description'?: string, 'metadata'?: mixed, 'name'?: string, 'percent': int|float}|object|null, 'tax'?: mixed}|object
     * @throws SdkError When body is omitted; use hasBody() or valueOrDefault().
     */
    public function getBody(): array|object { return $this->get('body'); }
    public function hasBody(): bool { return $this->has('body'); }
}

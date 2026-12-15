<?php
declare(strict_types=1);
namespace Flint;
/**
 * @internal
 *
 * @property-read array{'buyer_note'?: string, 'client_reference'?: string, 'customer_id'?: string, 'delivery'?: mixed, 'delivery_destination'?: mixed, 'discounts'?: list<mixed>, 'external_reference_id'?: string, 'handover'?: mixed, 'internal_note'?: string, 'inventory_routing_source'?: mixed, 'line_items': list<mixed>, 'metadata'?: mixed, 'requested_tip'?: mixed, 'tax'?: mixed}|object $body
 * Presence-aware input; omitted fields throw when accessed. */
final class OrdersCreateInput extends Model {
    /** @param array{'Flint-Buyer-Ip-Address'?: string, 'Flint-Merchant-Id'?: string, 'Flint-Mode'?: string, 'Flint-Sandbox-Id'?: string, 'body': array{'buyer_note'?: string, 'client_reference'?: string, 'customer_id'?: string, 'delivery'?: mixed, 'delivery_destination'?: mixed, 'discounts'?: list<mixed>, 'external_reference_id'?: string, 'handover'?: mixed, 'internal_note'?: string, 'inventory_routing_source'?: mixed, 'line_items': list<mixed>, 'metadata'?: mixed, 'requested_tip'?: mixed, 'tax'?: mixed}|object}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('OrdersCreateInput')); }
    /** The buyer's IPv4 or IPv6 address for rate limiting. Send it from your server with a secret API key, partner app token, or workload identity token. IPv6 zone identifiers are invalid. minLength: 1. maxLength: 64.
     * @return string
     * @throws SdkError When Flint-Buyer-Ip-Address is omitted; use hasFlintBuyerIpAddress() or valueOrDefault().
     */
    public function getFlintBuyerIpAddress(): string { return $this->get('Flint-Buyer-Ip-Address'); }
    public function hasFlintBuyerIpAddress(): bool { return $this->has('Flint-Buyer-Ip-Address'); }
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
    /** The request body for: Create order.
     * @return array{'buyer_note'?: string, 'client_reference'?: string, 'customer_id'?: string, 'delivery'?: mixed, 'delivery_destination'?: mixed, 'discounts'?: list<mixed>, 'external_reference_id'?: string, 'handover'?: mixed, 'internal_note'?: string, 'inventory_routing_source'?: mixed, 'line_items': list<mixed>, 'metadata'?: mixed, 'requested_tip'?: mixed, 'tax'?: mixed}|object
     * @throws SdkError When body is omitted; use hasBody() or valueOrDefault().
     */
    public function getBody(): array|object { return $this->get('body'); }
    public function hasBody(): bool { return $this->has('body'); }
}

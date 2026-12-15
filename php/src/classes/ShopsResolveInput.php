<?php
declare(strict_types=1);
namespace Flint;
/**
 * @internal
 *
 * @property-read string $shop_id
 * @property-read bool $include_checkout
 * @property-read array{'cart_key'?: string, 'client_reference'?: string, 'line_items': list<mixed>, 'prefill'?: mixed, 'resolution_context': string}|object $body
 * Presence-aware input; omitted fields throw when accessed. */
final class ShopsResolveInput extends Model {
    /** @param array{'shop_id': string, 'include_checkout'?: bool, 'body': array{'cart_key'?: string, 'client_reference'?: string, 'line_items': list<mixed>, 'prefill'?: mixed, 'resolution_context': string}|object}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ShopsResolveInput')); }
    /** Flint shop ID. Must be a valid ID with prefix shop_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE".
     * @return string
     * @throws SdkError When shop_id is omitted; use hasShopId() or valueOrDefault().
     */
    public function getShopId(): string { return $this->get('shop_id'); }
    public function hasShopId(): bool { return $this->has('shop_id'); }
    /** Include the buyer checkout read fields and `checkout_order` when a new hosted session is created. The fields match a read with the issued checkout credential. Replays return the launch fields.
     * @return bool
     * @throws SdkError When include_checkout is omitted; use hasIncludeCheckout() or valueOrDefault().
     */
    public function getIncludeCheckout(): bool { return $this->get('include_checkout'); }
    public function hasIncludeCheckout(): bool { return $this->has('include_checkout'); }
    /** A cart to turn into a hosted checkout. Example: {"line_items":[{"quantity":2,"shop_listing_id":"shl_01ARZ3NDEKTSV4RRFFQ69G5FAV"}],"resolution_context":"shrc_v1.example"}.
     * @return array{'cart_key'?: string, 'client_reference'?: string, 'line_items': list<mixed>, 'prefill'?: mixed, 'resolution_context': string}|object
     * @throws SdkError When body is omitted; use hasBody() or valueOrDefault().
     */
    public function getBody(): array|object { return $this->get('body'); }
    public function hasBody(): bool { return $this->has('body'); }
}

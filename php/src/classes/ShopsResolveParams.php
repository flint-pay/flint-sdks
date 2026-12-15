<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $cart_key
 * @property-read string $client_reference
 * @property-read list<ResolveShopLineItemRequestInput|array<array-key, mixed>|\stdClass> $line_items
 * @property-read PaymentLinkResolvePrefillRequestInput|array<array-key, mixed>|\stdClass $prefill
 * @property-read string $resolution_context
 * @property-read bool $include_checkout
 * Presence-aware input; omitted fields throw when accessed. */
final class ShopsResolveParams extends Model {
    /** @param array{'cart_key'?: string, 'client_reference'?: string, 'line_items': list<ResolveShopLineItemRequestInput|array<array-key, mixed>|\stdClass>, 'prefill'?: PaymentLinkResolvePrefillRequestInput|array<array-key, mixed>|\stdClass, 'resolution_context': string, 'include_checkout'?: bool}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ShopsResolveParams')); }
    /** Private random UUID version 4 shared by all checkout starts for one cart. Later resolves with the same lines reuse its open checkout across resolution contexts and idempotency keys. Changing the lines replaces the checkout only when its previous order can safely close unpaid. Use a fresh key for a new cart after the order is paid or placed. Format: uuid. minLength: 1.
     * @return string
     * @throws SdkError When cart_key is omitted; use hasCartKey() or valueOrDefault().
     */
    public function getCartKey(): string { return $this->get('cart_key'); }
    public function hasCartKey(): bool { return $this->has('cart_key'); }
    /** Buyer or cart reference copied to the order and checkout session. minLength: 1. maxLength: 255.
     * @return string
     * @throws SdkError When client_reference is omitted; use hasClientReference() or valueOrDefault().
     */
    public function getClientReference(): string { return $this->get('client_reference'); }
    public function hasClientReference(): bool { return $this->has('client_reference'); }
    /** Cart lines in order. Lines may repeat a listing. minItems: 1. maxItems: 50. [] (Value): {@see ResolveShopLineItemRequestInput}. A listing, quantity, and optional selections for one cart line.
     * @return list<ResolveShopLineItemRequestInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When line_items is omitted; use hasLineItems() or valueOrDefault().
     */
    public function getLineItems(): array { return $this->get('line_items'); }
    public function hasLineItems(): bool { return $this->has('line_items'); }
    /** Buyer-editable email prefill. Buyer-editable email prefill for payment-link checkout. It never identifies a customer.
     * @return PaymentLinkResolvePrefillRequestInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When prefill is omitted; use hasPrefill() or valueOrDefault().
     */
    public function getPrefill(): mixed { return $this->get('prefill'); }
    public function hasPrefill(): bool { return $this->has('prefill'); }
    /** Private resolution context from the public shop read. minLength: 1.
     * @return string
     * @throws SdkError When resolution_context is omitted; use hasResolutionContext() or valueOrDefault().
     */
    public function getResolutionContext(): string { return $this->get('resolution_context'); }
    public function hasResolutionContext(): bool { return $this->has('resolution_context'); }
    /** Include the buyer checkout read fields and `checkout_order` when a new hosted session is created. The fields match a read with the issued checkout credential. Replays return the launch fields.
     * @return bool
     * @throws SdkError When include_checkout is omitted; use hasIncludeCheckout() or valueOrDefault().
     */
    public function getIncludeCheckout(): bool { return $this->get('include_checkout'); }
    public function hasIncludeCheckout(): bool { return $this->has('include_checkout'); }
}

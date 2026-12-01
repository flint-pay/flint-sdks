<?php
declare(strict_types=1);
namespace Flint;
/**
 * @internal
 *
 * @property-read string $payment_link_id
 * @property-read int $sale_price_quantity
 * Presence-aware input; omitted fields throw when accessed. */
final class PaymentLinksGetPublicInput extends Model {
    /** @param array{'payment_link_id': string, 'sale_price_quantity'?: int}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PaymentLinksGetPublicInput')); }
    /** Flint payment link ID. Must be a valid ID with prefix pl_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM".
     * @return string
     * @throws SdkError When payment_link_id is omitted; use hasPaymentLinkId() or valueOrDefault().
     */
    public function getPaymentLinkId(): string { return $this->get('payment_link_id'); }
    public function hasPaymentLinkId(): bool { return $this->has('payment_link_id'); }
    /** Quantity for an additional automatic sale price preview. Defaults to the listing or link line's starting quantity. minimum: 1. maximum: 9999.
     * @return int
     * @throws SdkError When sale_price_quantity is omitted; use hasSalePriceQuantity() or valueOrDefault().
     */
    public function getSalePriceQuantity(): int { return $this->get('sale_price_quantity'); }
    public function hasSalePriceQuantity(): bool { return $this->has('sale_price_quantity'); }
}

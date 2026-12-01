<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read int $sale_price_quantity
 * Presence-aware input; omitted fields throw when accessed. */
final class PaymentLinksGetPublicParams extends Model {
    /** @param array{'sale_price_quantity'?: int}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PaymentLinksGetPublicParams')); }
    /** Quantity for an additional automatic sale price preview. Defaults to the listing or link line's starting quantity. minimum: 1. maximum: 9999.
     * @return int
     * @throws SdkError When sale_price_quantity is omitted; use hasSalePriceQuantity() or valueOrDefault().
     */
    public function getSalePriceQuantity(): int { return $this->get('sale_price_quantity'); }
    public function hasSalePriceQuantity(): bool { return $this->has('sale_price_quantity'); }
}

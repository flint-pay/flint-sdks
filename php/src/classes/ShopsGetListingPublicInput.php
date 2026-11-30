<?php
declare(strict_types=1);
namespace Flint;
/**
 * @internal
 *
 * @property-read string $shop_id
 * @property-read string $shop_listing_id
 * @property-read int $sale_price_quantity
 * Presence-aware input; omitted fields throw when accessed. */
final class ShopsGetListingPublicInput extends Model {
    /** @param array{'shop_id': string, 'shop_listing_id': string, 'sale_price_quantity'?: int}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ShopsGetListingPublicInput')); }
    /** Flint shop ID. Must be a valid ID with prefix shop_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND. Example: "shop_01KEZF7C005VQBPV4FZHDZPAHE".
     * @return string
     * @throws SdkError When shop_id is omitted; use hasShopId() or valueOrDefault().
     */
    public function getShopId(): string { return $this->get('shop_id'); }
    public function hasShopId(): bool { return $this->has('shop_id'); }
    /** Flint shop listing ID. Must be a valid ID with prefix shl_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND. Example: "shl_01KEZF7C005YZXRPWEH31ZXGKA".
     * @return string
     * @throws SdkError When shop_listing_id is omitted; use hasShopListingId() or valueOrDefault().
     */
    public function getShopListingId(): string { return $this->get('shop_listing_id'); }
    public function hasShopListingId(): bool { return $this->has('shop_listing_id'); }
    /** Quantity for an additional automatic sale price preview. Defaults to the listing or link line's starting quantity. minimum: 1. maximum: 9999.
     * @return int
     * @throws SdkError When sale_price_quantity is omitted; use hasSalePriceQuantity() or valueOrDefault().
     */
    public function getSalePriceQuantity(): int { return $this->get('sale_price_quantity'); }
    public function hasSalePriceQuantity(): bool { return $this->has('sale_price_quantity'); }
}

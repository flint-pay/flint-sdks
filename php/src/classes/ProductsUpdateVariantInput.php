<?php
declare(strict_types=1);
namespace Flint;
/**
 * @internal
 *
 * @property-read string $product_id
 * @property-read string $variant_id
 * @property-read array{'barcode'?: string|null, 'compare_at_price_money'?: array{'amount': string, 'currency': string}|object|null, 'delivery_profile_id'?: string|null, 'digital_delivery_url'?: string|null, 'expected_version'?: int, 'external_reference_id'?: string|null, 'gift_card_configuration'?: mixed, 'images'?: list<mixed>, 'inventory_item'?: mixed, 'inventory_item_id'?: string|null, 'license_key_configuration'?: array{'activation_limit'?: int|null, 'email_delivery_enabled'?: bool, 'key_prefix'?: string, 'source': string, 'validity_period_days'?: int|null}|object|array{'activation_limit'?: int|null, 'email_delivery_enabled'?: bool, 'license_key_pool_id': string, 'source': string, 'validity_period_days'?: int|null}|object|null, 'line_item_tax_category'?: string|null, 'metadata'?: array<array-key, string|null>|\stdClass|null, 'modifier_set_id'?: string|null, 'name'?: string|null, 'position'?: int, 'quantity_price_breaks'?: list<mixed>, 'release_date'?: string|null, 'selected_options'?: list<mixed>, 'sku'?: string|null, 'status'?: string, 'taxable'?: bool, 'unit_dimensions'?: array{'height': int|float, 'length': int|float, 'unit': string, 'width': int|float}|object|null, 'unit_price_money'?: array{'amount': string, 'currency': string}|object, 'unit_weight'?: array{'unit': string, 'value': int|float}|object|null}|object $body
 * Presence-aware input; omitted fields throw when accessed. */
final class ProductsUpdateVariantInput extends Model {
    /** @param array{'product_id': string, 'variant_id': string, 'Flint-Merchant-Id'?: string, 'Flint-Mode'?: string, 'Flint-Sandbox-Id'?: string, 'body': array{'barcode'?: string|null, 'compare_at_price_money'?: array{'amount': string, 'currency': string}|object|null, 'delivery_profile_id'?: string|null, 'digital_delivery_url'?: string|null, 'expected_version'?: int, 'external_reference_id'?: string|null, 'gift_card_configuration'?: mixed, 'images'?: list<mixed>, 'inventory_item'?: mixed, 'inventory_item_id'?: string|null, 'license_key_configuration'?: array{'activation_limit'?: int|null, 'email_delivery_enabled'?: bool, 'key_prefix'?: string, 'source': string, 'validity_period_days'?: int|null}|object|array{'activation_limit'?: int|null, 'email_delivery_enabled'?: bool, 'license_key_pool_id': string, 'source': string, 'validity_period_days'?: int|null}|object|null, 'line_item_tax_category'?: string|null, 'metadata'?: array<array-key, string|null>|\stdClass|null, 'modifier_set_id'?: string|null, 'name'?: string|null, 'position'?: int, 'quantity_price_breaks'?: list<mixed>, 'release_date'?: string|null, 'selected_options'?: list<mixed>, 'sku'?: string|null, 'status'?: string, 'taxable'?: bool, 'unit_dimensions'?: array{'height': int|float, 'length': int|float, 'unit': string, 'width': int|float}|object|null, 'unit_price_money'?: array{'amount': string, 'currency': string}|object, 'unit_weight'?: array{'unit': string, 'value': int|float}|object|null}|object}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ProductsUpdateVariantInput')); }
    /** Flint product ID. Must be a valid ID with prefix prod_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND. Example: "prod_01KEZF7C00BVSHCNWVH528HB66".
     * @return string
     * @throws SdkError When product_id is omitted; use hasProductId() or valueOrDefault().
     */
    public function getProductId(): string { return $this->get('product_id'); }
    public function hasProductId(): bool { return $this->has('product_id'); }
    /** Flint product variant ID. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
     * @return string
     * @throws SdkError When variant_id is omitted; use hasVariantId() or valueOrDefault().
     */
    public function getVariantId(): string { return $this->get('variant_id'); }
    public function hasVariantId(): bool { return $this->has('variant_id'); }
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
    /** Send only fields to change. Omitted fields keep their stored values except for generated variant names when selected_options changes. null clears nullable fields; null on any other field returns 400 INVALID_REQUEST with details[0].code INVALID_VALUE. Metadata merges by key, with at most 50 keys after merging. minProperties: 1.
     * @return array{'barcode'?: string|null, 'compare_at_price_money'?: array{'amount': string, 'currency': string}|object|null, 'delivery_profile_id'?: string|null, 'digital_delivery_url'?: string|null, 'expected_version'?: int, 'external_reference_id'?: string|null, 'gift_card_configuration'?: mixed, 'images'?: list<mixed>, 'inventory_item'?: mixed, 'inventory_item_id'?: string|null, 'license_key_configuration'?: array{'activation_limit'?: int|null, 'email_delivery_enabled'?: bool, 'key_prefix'?: string, 'source': string, 'validity_period_days'?: int|null}|object|array{'activation_limit'?: int|null, 'email_delivery_enabled'?: bool, 'license_key_pool_id': string, 'source': string, 'validity_period_days'?: int|null}|object|null, 'line_item_tax_category'?: string|null, 'metadata'?: array<array-key, string|null>|\stdClass|null, 'modifier_set_id'?: string|null, 'name'?: string|null, 'position'?: int, 'quantity_price_breaks'?: list<mixed>, 'release_date'?: string|null, 'selected_options'?: list<mixed>, 'sku'?: string|null, 'status'?: string, 'taxable'?: bool, 'unit_dimensions'?: array{'height': int|float, 'length': int|float, 'unit': string, 'width': int|float}|object|null, 'unit_price_money'?: array{'amount': string, 'currency': string}|object, 'unit_weight'?: array{'unit': string, 'value': int|float}|object|null}|object
     * @throws SdkError When body is omitted; use hasBody() or valueOrDefault().
     */
    public function getBody(): array|object { return $this->get('body'); }
    public function hasBody(): bool { return $this->has('body'); }
}

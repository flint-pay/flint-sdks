<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $bundle_id
 * @property-read string $description
 * @property-read LineItemFulfillmentRequestModelInput|array<array-key, mixed>|\stdClass $fulfillment
 * @property-read string $name
 * @property-read int $quantity
 * @property-read string $return_replacement_line_item_id
 * @property-read string $sku
 * @property-read array{'calculation': array{'components': list<array{'calculation_type'?: string, 'flat_money'?: array{'amount': string, 'currency': string}|object, 'jurisdiction': array{'code': string, 'country': string, 'level': string, 'name': string, 'state'?: string}|object, 'percent': int|float, 'tax_type': string, 'taxability_reason'?: string}|object>, 'price_mode': string}|object, 'line_item_tax_category'?: string, 'taxable'?: bool}|object $tax
 * @property-read string $type
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $unit_price_money
 * @property-read string $variant_id
 * Presence-aware input; omitted fields throw when accessed. */
final class UpdateReturnReplacementLineItemInputVariantInput extends Model {
    /** @param array{'bundle_id'?: string, 'description'?: string, 'fulfillment'?: LineItemFulfillmentRequestModelInput|array<array-key, mixed>|\stdClass, 'name'?: string, 'quantity': int, 'return_replacement_line_item_id'?: string, 'sku'?: string, 'tax'?: array{'calculation': array{'components': list<array{'calculation_type'?: string, 'flat_money'?: array{'amount': string, 'currency': string}|object, 'jurisdiction': array{'code': string, 'country': string, 'level': string, 'name': string, 'state'?: string}|object, 'percent': int|float, 'tax_type': string, 'taxability_reason'?: string}|object>, 'price_mode': string}|object, 'line_item_tax_category'?: string, 'taxable'?: bool}|object, 'type': string, 'unit_price_money'?: MoneyValueInput|array<array-key, mixed>|\stdClass, 'variant_id': string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('UpdateReturnReplacementLineItemInputVariantInput')); }
    /** ID of the bundle to send. Used when `type` is `bundle`. minLength: 1. Example: "bun_01KEZF7C00TQ6S76Z6CVQF5SVN".
     * @return string
     * @throws SdkError When bundle_id is omitted; use hasBundleId() or valueOrDefault().
     */
    public function getBundleId(): string { return $this->get('bundle_id'); }
    public function hasBundleId(): bool { return $this->has('bundle_id'); }
    /** Description of the replacement item. minLength: 1.
     * @return string
     * @throws SdkError When description is omitted; use hasDescription() or valueOrDefault().
     */
    public function getDescription(): string { return $this->get('description'); }
    public function hasDescription(): bool { return $this->has('description'); }
    /** Fulfillment requirements for custom replacement merchandise, using the same input as an order line. Required for custom lines; catalog lines use their catalog fulfillment profile. Fulfillment requirements you supply for an order line item, such as allowed fulfillment types, package size and weight, and origin.
     * @return LineItemFulfillmentRequestModelInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When fulfillment is omitted; use hasFulfillment() or valueOrDefault().
     */
    public function getFulfillment(): mixed { return $this->get('fulfillment'); }
    public function hasFulfillment(): bool { return $this->has('fulfillment'); }
    /** Name of the replacement item. Required when `type` is `custom`. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported. minLength: 1.
     * @return string
     * @throws SdkError When name is omitted; use hasName() or valueOrDefault().
     */
    public function getName(): string { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** Whole-number quantity; fractional quantities are not supported. Format: int64.
     * @return int
     * @throws SdkError When quantity is omitted; use hasQuantity() or valueOrDefault().
     */
    public function getQuantity(): int { return $this->get('quantity'); }
    public function hasQuantity(): bool { return $this->has('quantity'); }
    /** ID of an existing replacement line to keep. Leave out to add a new line. minLength: 1. Example: "retrepli_01KEZF7C00F6P8VWG80G0JC8W2".
     * @return string
     * @throws SdkError When return_replacement_line_item_id is omitted; use hasReturnReplacementLineItemId() or valueOrDefault().
     */
    public function getReturnReplacementLineItemId(): string { return $this->get('return_replacement_line_item_id'); }
    public function hasReturnReplacementLineItemId(): bool { return $this->has('return_replacement_line_item_id'); }
    /** SKU of the replacement item. minLength: 1.
     * @return string
     * @throws SdkError When sku is omitted; use hasSku() or valueOrDefault().
     */
    public function getSku(): string { return $this->get('sku'); }
    public function hasSku(): bool { return $this->has('sku'); }
    /** Tax inputs for this replacement, in the same shape as a draft order line's tax. Only merchants can supply them. Omit on a proposed line edit to keep its tax inputs. With automatic tax, custom merchandise accepts taxable (default true) and line_item_tax_category (default: the order's default category); catalog merchandise uses its catalog taxability. With external tax, send calculation; an unambiguous original calculation for matching returned merchandise at the original destination is reused when you omit it. Tax settings you supply for a draft order line item: its tax category, whether it is taxable, and an optional tax calculation. External tax calculation for this catalog replacement. Its taxability comes from the catalog. calculation (Required): {@see OrderDraftLineItemTaxCalculationRequestModelInput}. The tax you supply for this line item. Used when the order's tax `mode` is `external`. A tax calculation you supply for a draft order line item, made of tax components and a price mode. calculation.components (Required): Array of {@see OrderDraftTaxComponentRequestModelInput}. The tax for this line item or charge, one component per jurisdiction and tax type. Each is a `percentage` tax. minItems: 1. calculation.components[] (Value): {@see OrderDraftTaxComponentRequestModelInput}. One tax component of a draft line item calculation, with its jurisdiction, tax type, and percentage or flat amount. calculation.price_mode (Required): string. Whether the price this tax applies to already includes the tax. Value enum: "additive", "inclusive". line_item_tax_category (Optional): string. Flint line-item tax category. Value enum: "general", "physical_goods", "digital_goods", "software", "saas", "services", "professional_services", "food", "prepared_food", "clothing", "medical_goods", "admission". taxable (Optional): boolean. Whether the line item is subject to tax.
     * @return array{'calculation': array{'components': list<array{'calculation_type'?: string, 'flat_money'?: array{'amount': string, 'currency': string}|object, 'jurisdiction': array{'code': string, 'country': string, 'level': string, 'name': string, 'state'?: string}|object, 'percent': int|float, 'tax_type': string, 'taxability_reason'?: string}|object>, 'price_mode': string}|object, 'line_item_tax_category'?: string, 'taxable'?: bool}|object
     * @throws SdkError When tax is omitted; use hasTax() or valueOrDefault().
     */
    public function getTax(): array|object { return $this->get('tax'); }
    public function hasTax(): bool { return $this->has('tax'); }
    /** The source of the replacement merchandise: variant, bundle, or custom. Value enum: "variant".
     * @return string
     * @throws SdkError When type is omitted; use hasType() or valueOrDefault().
     */
    public function getType(): string { return $this->get('type'); }
    public function hasType(): bool { return $this->has('type'); }
    /** Price of one replacement unit. Required when `type` is `custom` or `pricing_basis` is `merchant_agreed_price`. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValueInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When unit_price_money is omitted; use hasUnitPriceMoney() or valueOrDefault().
     */
    public function getUnitPriceMoney(): mixed { return $this->get('unit_price_money'); }
    public function hasUnitPriceMoney(): bool { return $this->has('unit_price_money'); }
    /** ID of the variant to send. Used when `type` is `variant`. minLength: 1. Example: "var_01KEZF7C004GSH2KT8CNYVMHGX".
     * @return string
     * @throws SdkError When variant_id is omitted; use hasVariantId() or valueOrDefault().
     */
    public function getVariantId(): string { return $this->get('variant_id'); }
    public function hasVariantId(): bool { return $this->has('variant_id'); }
}

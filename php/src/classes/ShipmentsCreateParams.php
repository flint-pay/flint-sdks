<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read bool $allow_refunded_units
 * @property-read string $direction
 * @property-read int $expected_fulfillment_version
 * @property-read string $external_reference_id
 * @property-read string $external_system
 * @property-read string $fulfillment_id
 * @property-read MetadataRequestInput|array<array-key, mixed>|\stdClass $metadata
 * @property-read list<PackageCreateRequestInput|array<array-key, mixed>|\stdClass> $packages
 * @property-read string $return_id
 * @property-read list<ReturnShipmentLineItemAllocationRequestInput|array<array-key, mixed>|\stdClass> $return_line_items
 * Presence-aware input; omitted fields throw when accessed. */
final class ShipmentsCreateParams extends Model {
    /** @param array{'allow_refunded_units'?: bool, 'direction': string, 'expected_fulfillment_version'?: int, 'external_reference_id'?: string, 'external_system'?: string, 'fulfillment_id': string, 'metadata'?: MetadataRequestInput|array<array-key, mixed>|\stdClass, 'packages'?: list<PackageCreateRequestInput|array<array-key, mixed>|\stdClass>, 'return_id'?: string, 'return_line_items'?: list<ReturnShipmentLineItemAllocationRequestInput|array<array-key, mixed>|\stdClass>, 'Flint-Merchant-Id'?: string, 'Flint-Mode'?: string, 'Flint-Sandbox-Id'?: string}|object|array{'allow_refunded_units'?: bool, 'direction': string, 'expected_fulfillment_version'?: int, 'external_reference_id'?: string, 'external_system'?: string, 'fulfillment_id'?: string, 'metadata'?: MetadataRequestInput|array<array-key, mixed>|\stdClass, 'packages'?: list<PackageCreateRequestInput|array<array-key, mixed>|\stdClass>, 'return_id': string, 'return_line_items': list<ReturnShipmentLineItemAllocationRequestInput|array<array-key, mixed>|\stdClass>, 'Flint-Merchant-Id'?: string, 'Flint-Mode'?: string, 'Flint-Sandbox-Id'?: string}|object $values */
    public function __construct(mixed $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ShipmentsCreateParams')); }
    /** Set to true to hand over units the buyer no longer paid for. Defaults to false.
     * @return bool
     * @throws SdkError When allow_refunded_units is omitted; use hasAllowRefundedUnits() or valueOrDefault().
     */
    public function getAllowRefundedUnits(): bool { return $this->get('allow_refunded_units'); }
    public function hasAllowRefundedUnits(): bool { return $this->has('allow_refunded_units'); }
    /** Whether the shipment sends items to the buyer or returns items to the merchant. Value enum: "outbound", "return".
     * @return string
     * @throws SdkError When direction is omitted; use hasDirection() or valueOrDefault().
     */
    public function getDirection(): string { return $this->get('direction'); }
    public function hasDirection(): bool { return $this->has('direction'); }
    /** Optional version of the owning fulfillment. If the version changed, Flint refuses the request before creating any records. Format: uint64. minimum: 1.
     * @return int
     * @throws SdkError When expected_fulfillment_version is omitted; use hasExpectedFulfillmentVersion() or valueOrDefault().
     */
    public function getExpectedFulfillmentVersion(): int { return $this->get('expected_fulfillment_version'); }
    public function hasExpectedFulfillmentVersion(): bool { return $this->has('expected_fulfillment_version'); }
    /** Caller-owned identifier for this resource in an external system. Requires external_system. External references are not unique. Use Idempotency-Key for retries. minLength: 1. maxLength: 255. Example: "warehouse-1842".
     * @return string
     * @throws SdkError When external_reference_id is omitted; use hasExternalReferenceId() or valueOrDefault().
     */
    public function getExternalReferenceId(): string { return $this->get('external_reference_id'); }
    public function hasExternalReferenceId(): bool { return $this->has('external_reference_id'); }
    /** Name of the external system that external_reference_id belongs to. External references are not unique. Use Idempotency-Key for retries. minLength: 1.
     * @return string
     * @throws SdkError When external_system is omitted; use hasExternalSystem() or valueOrDefault().
     */
    public function getExternalSystem(): string { return $this->get('external_system'); }
    public function hasExternalSystem(): bool { return $this->has('external_system'); }
    /** Shipment fulfillment that owns an outbound shipment. Required when direction is outbound; forbidden when direction is return. minLength: 1. Example: "ful_01KEZF7C00F24WVSTTWR1FQX5T".
     * @return string
     * @throws SdkError When fulfillment_id is omitted; use hasFulfillmentId() or valueOrDefault().
     */
    public function getFulfillmentId(): string { return $this->get('fulfillment_id'); }
    public function hasFulfillmentId(): bool { return $this->has('fulfillment_id'); }
    /** Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. Caller-owned key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs. Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys starting with flint_ are reserved for Flint. maxProperties: 50.
     * @return MetadataRequestInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When metadata is omitted; use hasMetadata() or valueOrDefault().
     */
    public function getMetadata(): mixed { return $this->get('metadata'); }
    public function hasMetadata(): bool { return $this->has('metadata'); }
    /** Creates packages atomically with an outbound shipment. Items are optional per package. Created packages are included in the response. minItems: 1. maxItems: 20. [] (Value): {@see PackageCreateRequestInput}. Package to create inline with its enclosing shipment or fulfillment. Set status to created before handoff, or shipped to report handoff during creation.
     * @return list<PackageCreateRequestInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When packages is omitted; use hasPackages() or valueOrDefault().
     */
    public function getPackages(): array { return $this->get('packages'); }
    public function hasPackages(): bool { return $this->has('packages'); }
    /** Return associated with this shipment, when its direction is return. minLength: 1. Example: "ret_01KEZF7C00PG93650ZKVQNGF7X".
     * @return string
     * @throws SdkError When return_id is omitted; use hasReturnId() or valueOrDefault().
     */
    public function getReturnId(): string { return $this->get('return_id'); }
    public function hasReturnId(): bool { return $this->has('return_id'); }
    /** Return lines and quantities the shipment carries. minItems: 1. [] (Value): {@see ReturnShipmentLineItemAllocationRequestInput}. A Return line and the quantity to place in a return shipment or package. The enclosing Return or shipment determines its parent.
     * @return list<ReturnShipmentLineItemAllocationRequestInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When return_line_items is omitted; use hasReturnLineItems() or valueOrDefault().
     */
    public function getReturnLineItems(): array { return $this->get('return_line_items'); }
    public function hasReturnLineItems(): bool { return $this->has('return_line_items'); }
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
}

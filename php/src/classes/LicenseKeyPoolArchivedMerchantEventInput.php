<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $api_version
 * @property-read string|\DateTimeInterface $created_at
 * @property-read array{'actor'?: array{'actor_id'?: string, 'actor_type': string, ...}|object, 'object': array{'available_quantity': int, 'created_at': string|\DateTimeInterface, 'held_quantity': int, 'issued_quantity': int, 'license_key_pool_id': string, 'low_stock_threshold': int|null, 'metadata': MetadataMapInput|array<array-key, mixed>|\stdClass, 'name': string, 'pending_quantity': int, 'public_validation_enabled': bool, 'removed_quantity': int, 'status': string, 'updated_at': string|\DateTimeInterface, 'version': int, ...}|object, 'previous_attributes'?: array{'available_quantity'?: int|null, 'created_at'?: string|\DateTimeInterface|null, 'held_quantity'?: int|null, 'issued_quantity'?: int|null, 'license_key_pool_id'?: string|null, 'low_stock_threshold'?: int|null, 'metadata'?: MetadataMapPreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'name'?: string|null, 'pending_quantity'?: int|null, 'public_validation_enabled'?: bool|null, 'removed_quantity'?: int|null, 'status'?: string|null, 'updated_at'?: string|\DateTimeInterface|null, 'version'?: int|null, ...}|object}|object $data
 * @property-read string $event_source
 * @property-read string $event_type
 * @property-read string $merchant_id
 * @property-read string $mode
 * @property-read int $payload_version
 * @property-read array{'id': string, 'idempotency_key'?: string}|object|null $request
 * @property-read string $sandbox_id
 * @property-read bool $test
 * @property-read string $webhook_event_id
 * Presence-aware input; omitted fields throw when accessed. */
final class LicenseKeyPoolArchivedMerchantEventInput extends Model {
    /** @param array{'api_version': string, 'created_at': string|\DateTimeInterface, 'data': array{'actor'?: array{'actor_id'?: string, 'actor_type': string, ...}|object, 'object': array{'available_quantity': int, 'created_at': string|\DateTimeInterface, 'held_quantity': int, 'issued_quantity': int, 'license_key_pool_id': string, 'low_stock_threshold': int|null, 'metadata': MetadataMapInput|array<array-key, mixed>|\stdClass, 'name': string, 'pending_quantity': int, 'public_validation_enabled': bool, 'removed_quantity': int, 'status': string, 'updated_at': string|\DateTimeInterface, 'version': int, ...}|object, 'previous_attributes'?: array{'available_quantity'?: int|null, 'created_at'?: string|\DateTimeInterface|null, 'held_quantity'?: int|null, 'issued_quantity'?: int|null, 'license_key_pool_id'?: string|null, 'low_stock_threshold'?: int|null, 'metadata'?: MetadataMapPreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'name'?: string|null, 'pending_quantity'?: int|null, 'public_validation_enabled'?: bool|null, 'removed_quantity'?: int|null, 'status'?: string|null, 'updated_at'?: string|\DateTimeInterface|null, 'version'?: int|null, ...}|object}|object, 'event_source': string, 'event_type': string, 'merchant_id': string, 'mode': string, 'payload_version': int, 'request': array{'id': string, 'idempotency_key'?: string}|object|null, 'sandbox_id'?: string, 'test': bool, 'webhook_event_id': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LicenseKeyPoolArchivedMerchantEventInput')); }
    /** API version used to render this delivery attempt. The older of the event version and the endpoint version when the attempt runs, with default resolved to the merchant pin. Format: date. Example: "2026-08-02".
     * @return string
     * @throws SdkError When api_version is omitted; use hasApiVersion() or valueOrDefault().
     */
    public function getApiVersion(): string { return $this->get('api_version'); }
    public function hasApiVersion(): bool { return $this->has('api_version'); }
    /** When Flint recorded the event. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When created_at is omitted; use hasCreatedAt() or valueOrDefault().
     */
    public function getCreatedAt(): string|\DateTimeInterface { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** The resource snapshot recorded for this event and rendered at the delivery API version. actor (Optional): {@see ReturnActorInput}. Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. object (Required): object. The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. object.available_quantity (Required): integer. Count of keys still for sale, expressed as a whole number because fractional quantities are not supported. Format: int64. object.created_at (Required): string. When the pool was created. Format: date-time. Example: "2026-08-02T16:00:00Z". object.held_quantity (Required): integer. Count of keys reserved for payments in progress, expressed as a whole number because fractional quantities are not supported. Format: int64. object.issued_quantity (Required): integer. Count of keys assigned to licenses, expressed as a whole number because fractional quantities are not supported. Format: int64. object.license_key_pool_id (Required): string. The license key pool ID. pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". object.low_stock_threshold (Required): integer or null. Available quantity at or below which the pool is low on stock. Null when no threshold is set. Format: int64. minimum: 1. maximum: 9007199254740991. object.metadata (Required): {@see MetadataMapInput}. Merchant-defined key-value pairs. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them. object.name (Required): string. The name of the pool. minLength: 1. maxLength: 255. object.pending_quantity (Required): integer. Count of paid units waiting for a key, expressed as a whole number because fractional quantities are not supported. Format: int64. object.public_validation_enabled (Required): boolean. Whether the pool permits validation without a credential. All keys that have not been removed must have at least 16 characters. object.removed_quantity (Required): integer. Count of keys withdrawn from stock, expressed as a whole number because fractional quantities are not supported. Format: int64. object.status (Required): string. Whether the pool is active or archived. Value enum: "active", "archived". object.updated_at (Required): string. When the pool's version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required): integer. Persisted version of this resource's owned state. Expanded resources and external observations can change independently. Format: uint64. minimum: 1. previous_attributes (Optional): object. Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. previous_attributes.available_quantity (Optional): integer or null. Count of keys still for sale, expressed as a whole number because fractional quantities are not supported. previous_attributes.available_quantity.anyOf[1] (Value): integer. Count of keys still for sale, expressed as a whole number because fractional quantities are not supported. Format: int64. previous_attributes.available_quantity.anyOf[2] (Value): null. previous_attributes.created_at (Optional): string or null. When the pool was created. previous_attributes.created_at.anyOf[1] (Value): string. When the pool was created. Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.held_quantity (Optional): integer or null. Count of keys reserved for payments in progress, expressed as a whole number because fractional quantities are not supported. previous_attributes.held_quantity.anyOf[1] (Value): integer. Count of keys reserved for payments in progress, expressed as a whole number because fractional quantities are not supported. Format: int64. previous_attributes.held_quantity.anyOf[2] (Value): null. previous_attributes.issued_quantity (Optional): integer or null. Count of keys assigned to licenses, expressed as a whole number because fractional quantities are not supported. previous_attributes.issued_quantity.anyOf[1] (Value): integer. Count of keys assigned to licenses, expressed as a whole number because fractional quantities are not supported. Format: int64. previous_attributes.issued_quantity.anyOf[2] (Value): null. previous_attributes.license_key_pool_id (Optional): string or null. The license key pool ID. previous_attributes.license_key_pool_id.anyOf[1] (Value): string. The license key pool ID. pattern: ^lkp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lkp_01KEZF7C00AQV1X2DPWG2NXS7H". previous_attributes.license_key_pool_id.anyOf[2] (Value): null. previous_attributes.low_stock_threshold (Optional): integer or null. Available quantity at or below which the pool is low on stock. Null when no threshold is set. previous_attributes.low_stock_threshold.anyOf[1] (Value): integer. Available quantity at or below which the pool is low on stock. Null when no threshold is set. Format: int64. minimum: 1. maximum: 9007199254740991. previous_attributes.low_stock_threshold.anyOf[2] (Value): null. previous_attributes.metadata (Optional): {@see MetadataMapPreviousAttributesInput} or null. Merchant-defined key-value pairs. previous_attributes.metadata.anyOf[1] (Value): {@see MetadataMapPreviousAttributesInput}. previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.name (Optional): string or null. The name of the pool. previous_attributes.name.anyOf[1] (Value): string. The name of the pool. minLength: 1. maxLength: 255. previous_attributes.name.anyOf[2] (Value): null. previous_attributes.pending_quantity (Optional): integer or null. Count of paid units waiting for a key, expressed as a whole number because fractional quantities are not supported. previous_attributes.pending_quantity.anyOf[1] (Value): integer. Count of paid units waiting for a key, expressed as a whole number because fractional quantities are not supported. Format: int64. previous_attributes.pending_quantity.anyOf[2] (Value): null. previous_attributes.public_validation_enabled (Optional): boolean or null. Whether the pool permits validation without a credential. All keys that have not been removed must have at least 16 characters. previous_attributes.public_validation_enabled.anyOf[1] (Value): boolean. Whether the pool permits validation without a credential. All keys that have not been removed must have at least 16 characters. previous_attributes.public_validation_enabled.anyOf[2] (Value): null. previous_attributes.removed_quantity (Optional): integer or null. Count of keys withdrawn from stock, expressed as a whole number because fractional quantities are not supported. previous_attributes.removed_quantity.anyOf[1] (Value): integer. Count of keys withdrawn from stock, expressed as a whole number because fractional quantities are not supported. Format: int64. previous_attributes.removed_quantity.anyOf[2] (Value): null. previous_attributes.status (Optional): string or null. Whether the pool is active or archived. Value enum: "active", "archived". previous_attributes.status.anyOf[1] (Value): string. Whether the pool is active or archived. Value enum: "active", "archived". previous_attributes.status.anyOf[2] (Value): null. previous_attributes.updated_at (Optional): string or null. When the pool's version last changed. previous_attributes.updated_at.anyOf[1] (Value): string. When the pool's version last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version (Optional): integer or null. Persisted version of this resource's owned state. Expanded resources and external observations can change independently. previous_attributes.version.anyOf[1] (Value): integer. Persisted version of this resource's owned state. Expanded resources and external observations can change independently. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     * @return array{'actor'?: array{'actor_id'?: string, 'actor_type': string, ...}|object, 'object': array{'available_quantity': int, 'created_at': string|\DateTimeInterface, 'held_quantity': int, 'issued_quantity': int, 'license_key_pool_id': string, 'low_stock_threshold': int|null, 'metadata': MetadataMapInput|array<array-key, mixed>|\stdClass, 'name': string, 'pending_quantity': int, 'public_validation_enabled': bool, 'removed_quantity': int, 'status': string, 'updated_at': string|\DateTimeInterface, 'version': int, ...}|object, 'previous_attributes'?: array{'available_quantity'?: int|null, 'created_at'?: string|\DateTimeInterface|null, 'held_quantity'?: int|null, 'issued_quantity'?: int|null, 'license_key_pool_id'?: string|null, 'low_stock_threshold'?: int|null, 'metadata'?: MetadataMapPreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'name'?: string|null, 'pending_quantity'?: int|null, 'public_validation_enabled'?: bool|null, 'removed_quantity'?: int|null, 'status'?: string|null, 'updated_at'?: string|\DateTimeInterface|null, 'version'?: int|null, ...}|object}|object
     * @throws SdkError When data is omitted; use hasData() or valueOrDefault().
     */
    public function getData(): array|object { return $this->get('data'); }
    public function hasData(): bool { return $this->has('data'); }
    /** The origin of the event. Selects the webhook envelope and the fields in source. Value enum: "merchant".
     * @return string
     * @throws SdkError When event_source is omitted; use hasEventSource() or valueOrDefault().
     */
    public function getEventSource(): string { return $this->get('event_source'); }
    public function hasEventSource(): bool { return $this->has('event_source'); }
    /** The resource change or condition this event announces. Value enum: "license_key_pool.archived".
     * @return string
     * @throws SdkError When event_type is omitted; use hasEventType() or valueOrDefault().
     */
    public function getEventType(): string { return $this->get('event_type'); }
    public function hasEventType(): bool { return $this->has('event_type'); }
    /** ID of the merchant this resource belongs to. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E".
     * @return string
     * @throws SdkError When merchant_id is omitted; use hasMerchantId() or valueOrDefault().
     */
    public function getMerchantId(): string { return $this->get('merchant_id'); }
    public function hasMerchantId(): bool { return $this->has('merchant_id'); }
    /** Environment used for this resource or request. Value enum: "test", "live".
     * @return string
     * @throws SdkError When mode is omitted; use hasMode() or valueOrDefault().
     */
    public function getMode(): string { return $this->get('mode'); }
    public function hasMode(): bool { return $this->has('mode'); }
    /** 2 for every current event. 1 only for an event queued before 2026-10-16 and delivered afterwards, which keeps its previous data shape. Value enum: 1, 2.
     * @return int
     * @throws SdkError When payload_version is omitted; use hasPayloadVersion() or valueOrDefault().
     */
    public function getPayloadVersion(): int { return $this->get('payload_version'); }
    public function hasPayloadVersion(): bool { return $this->has('payload_version'); }
    /** The originating request. `null` when the event has no originating request ID. id (Required): string. Request ID of the request that caused the event. idempotency_key (Optional): string. The Idempotency-Key the originating request sent. Absent when it sent none.
     * @return array{'id': string, 'idempotency_key'?: string}|object|null
     * @throws SdkError When request is omitted; use hasRequest() or valueOrDefault().
     */
    public function getRequest(): array|object|null { return $this->get('request'); }
    public function hasRequest(): bool { return $this->has('request'); }
    /** Public sandbox ID for this event. Present exactly when mode is test; omitted in live mode. Example: "test_01KEZF7C00JC77HTMTB2XHNPE0".
     * @return string
     * @throws SdkError When sandbox_id is omitted; use hasSandboxId() or valueOrDefault().
     */
    public function getSandboxId(): string { return $this->get('sandbox_id'); }
    public function hasSandboxId(): bool { return $this->has('sandbox_id'); }
    /** true for a synthetic event sent from the test-events endpoint, false otherwise.
     * @return bool
     * @throws SdkError When test is omitted; use hasTest() or valueOrDefault().
     */
    public function getTest(): bool { return $this->get('test'); }
    public function hasTest(): bool { return $this->has('test'); }
    /** Stable ID of the recorded webhook event, shared by its delivery attempts. Example: "whev_01KEZF7C00362MS3HV970TRZGS".
     * @return string
     * @throws SdkError When webhook_event_id is omitted; use hasWebhookEventId() or valueOrDefault().
     */
    public function getWebhookEventId(): string { return $this->get('webhook_event_id'); }
    public function hasWebhookEventId(): bool { return $this->has('webhook_event_id'); }
}

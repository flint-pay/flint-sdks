<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $api_version
 * @property-read string|\DateTimeInterface $created_at
 * @property-read array{'actor'?: ReturnActorInput|array<array-key, mixed>|\stdClass, 'object': array{'assigned_bundle_count': int, 'assigned_product_count': int, 'category_id': string, 'created_at': string|\DateTimeInterface, 'description'?: string, 'external_reference_id'?: string, 'handle': string, 'merchant_id': string, 'metadata'?: MetadataMapInput|array<array-key, mixed>|\stdClass, 'name': string, 'status': string, 'targeting_reference_count': int, 'updated_at': string|\DateTimeInterface, 'version': int, ...}|object, 'previous_attributes'?: array{'assigned_bundle_count'?: int|null, 'assigned_product_count'?: int|null, 'category_id'?: string|null, 'created_at'?: string|\DateTimeInterface|null, 'description'?: string|null, 'external_reference_id'?: string|null, 'handle'?: string|null, 'merchant_id'?: string|null, 'metadata'?: MetadataMapPreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'name'?: string|null, 'status'?: string|null, 'targeting_reference_count'?: int|null, 'updated_at'?: string|\DateTimeInterface|null, 'version'?: int|null, ...}|object}|object $data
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
final class CategoryUpdatedMerchantEventInput extends Model {
    /** @param array{'api_version': string, 'created_at': string|\DateTimeInterface, 'data': array{'actor'?: ReturnActorInput|array<array-key, mixed>|\stdClass, 'object': array{'assigned_bundle_count': int, 'assigned_product_count': int, 'category_id': string, 'created_at': string|\DateTimeInterface, 'description'?: string, 'external_reference_id'?: string, 'handle': string, 'merchant_id': string, 'metadata'?: MetadataMapInput|array<array-key, mixed>|\stdClass, 'name': string, 'status': string, 'targeting_reference_count': int, 'updated_at': string|\DateTimeInterface, 'version': int, ...}|object, 'previous_attributes'?: array{'assigned_bundle_count'?: int|null, 'assigned_product_count'?: int|null, 'category_id'?: string|null, 'created_at'?: string|\DateTimeInterface|null, 'description'?: string|null, 'external_reference_id'?: string|null, 'handle'?: string|null, 'merchant_id'?: string|null, 'metadata'?: MetadataMapPreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'name'?: string|null, 'status'?: string|null, 'targeting_reference_count'?: int|null, 'updated_at'?: string|\DateTimeInterface|null, 'version'?: int|null, ...}|object}|object, 'event_source': string, 'event_type': string, 'merchant_id': string, 'mode': string, 'payload_version': int, 'request': array{'id': string, 'idempotency_key'?: string}|object|null, 'sandbox_id'?: string, 'test': bool, 'webhook_event_id': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CategoryUpdatedMerchantEventInput')); }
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
    /** The resource snapshot recorded for this event and rendered at the delivery API version. actor (Optional): {@see ReturnActorInput}. Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. object (Required): object. The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. object.assigned_bundle_count (Required): integer. Number of bundles currently assigned to the category. Format: int64. object.assigned_product_count (Required): integer. Number of products currently assigned to the category. Format: int64. object.category_id (Required): string. Stable identifier of the category. Example: "ctg_01KEZF7C001T4WWBPVGWRZD88Q". object.created_at (Required): string. When this resource was created, as an RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.description (Optional): string. Description of the category. object.external_reference_id (Optional): string. Caller-owned identifier for this resource in an external system. maxLength: 255. Example: "warehouse-1842". object.handle (Required): string. Immutable handle used to assign this category to products and bundles. object.merchant_id (Required): string. Identifier of the merchant that owns this resource. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.metadata (Optional): {@see MetadataMapInput}. Caller-owned metadata stored on this resource. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them. object.name (Required): string. Category name shown to buyers. object.status (Required): string. Category lifecycle status. Active categories can be assigned; deleted is returned only by DELETE. Value enum: "active", "deleted". object.targeting_reference_count (Required): integer. Number of promotions, return reasons, return policies, earning rules on unarchived loyalty programs, and unarchived loyalty rewards that reference this category. A return policy counts once if any of its versions references the category. Deleting the category is refused with `409 RESOURCE_IN_USE` while this or `assigned_product_count` or `assigned_bundle_count` is above zero. Format: int64. object.updated_at (Required): string. When this resource last changed, as an RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required): integer. Persisted owned-state version. Clock-based availability and expanded resources do not advance this counter. Format: uint64. minimum: 1. previous_attributes (Optional): object. Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. previous_attributes.assigned_bundle_count (Optional): integer or null. Number of bundles currently assigned to the category. previous_attributes.assigned_bundle_count.anyOf[1] (Value): integer. Number of bundles currently assigned to the category. Format: int64. previous_attributes.assigned_bundle_count.anyOf[2] (Value): null. previous_attributes.assigned_product_count (Optional): integer or null. Number of products currently assigned to the category. previous_attributes.assigned_product_count.anyOf[1] (Value): integer. Number of products currently assigned to the category. Format: int64. previous_attributes.assigned_product_count.anyOf[2] (Value): null. previous_attributes.category_id (Optional): string or null. Stable identifier of the category. previous_attributes.category_id.anyOf[1] (Value): string. Stable identifier of the category. Example: "ctg_01KEZF7C001T4WWBPVGWRZD88Q". previous_attributes.category_id.anyOf[2] (Value): null. previous_attributes.created_at (Optional): string or null. When this resource was created, as an RFC3339 timestamp. previous_attributes.created_at.anyOf[1] (Value): string. When this resource was created, as an RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.description (Optional): string or null. Description of the category. previous_attributes.description.anyOf[1] (Value): string. Description of the category. previous_attributes.description.anyOf[2] (Value): null. previous_attributes.external_reference_id (Optional): string or null. Caller-owned identifier for this resource in an external system. previous_attributes.external_reference_id.anyOf[1] (Value): string. Caller-owned identifier for this resource in an external system. maxLength: 255. Example: "warehouse-1842". previous_attributes.external_reference_id.anyOf[2] (Value): null. previous_attributes.handle (Optional): string or null. Immutable handle used to assign this category to products and bundles. previous_attributes.handle.anyOf[1] (Value): string. Immutable handle used to assign this category to products and bundles. previous_attributes.handle.anyOf[2] (Value): null. previous_attributes.merchant_id (Optional): string or null. Identifier of the merchant that owns this resource. previous_attributes.merchant_id.anyOf[1] (Value): string. Identifier of the merchant that owns this resource. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". previous_attributes.merchant_id.anyOf[2] (Value): null. previous_attributes.metadata (Optional): {@see MetadataMapPreviousAttributesInput} or null. Caller-owned metadata stored on this resource. previous_attributes.metadata.anyOf[1] (Value): {@see MetadataMapPreviousAttributesInput}. previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.name (Optional): string or null. Category name shown to buyers. previous_attributes.name.anyOf[1] (Value): string. Category name shown to buyers. previous_attributes.name.anyOf[2] (Value): null. previous_attributes.status (Optional): string or null. Category lifecycle status. Active categories can be assigned; deleted is returned only by DELETE. Value enum: "active", "deleted". previous_attributes.status.anyOf[1] (Value): string. Category lifecycle status. Active categories can be assigned; deleted is returned only by DELETE. Value enum: "active", "deleted". previous_attributes.status.anyOf[2] (Value): null. previous_attributes.targeting_reference_count (Optional): integer or null. Number of promotions, return reasons, return policies, earning rules on unarchived loyalty programs, and unarchived loyalty rewards that reference this category. A return policy counts once if any of its versions references the category. Deleting the category is refused with `409 RESOURCE_IN_USE` while this or `assigned_product_count` or `assigned_bundle_count` is above zero. previous_attributes.targeting_reference_count.anyOf[1] (Value): integer. Number of promotions, return reasons, return policies, earning rules on unarchived loyalty programs, and unarchived loyalty rewards that reference this category. A return policy counts once if any of its versions references the category. Deleting the category is refused with `409 RESOURCE_IN_USE` while this or `assigned_product_count` or `assigned_bundle_count` is above zero. Format: int64. previous_attributes.targeting_reference_count.anyOf[2] (Value): null. previous_attributes.updated_at (Optional): string or null. When this resource last changed, as an RFC3339 timestamp. previous_attributes.updated_at.anyOf[1] (Value): string. When this resource last changed, as an RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version (Optional): integer or null. Persisted owned-state version. Clock-based availability and expanded resources do not advance this counter. previous_attributes.version.anyOf[1] (Value): integer. Persisted owned-state version. Clock-based availability and expanded resources do not advance this counter. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     * @return array{'actor'?: ReturnActorInput|array<array-key, mixed>|\stdClass, 'object': array{'assigned_bundle_count': int, 'assigned_product_count': int, 'category_id': string, 'created_at': string|\DateTimeInterface, 'description'?: string, 'external_reference_id'?: string, 'handle': string, 'merchant_id': string, 'metadata'?: MetadataMapInput|array<array-key, mixed>|\stdClass, 'name': string, 'status': string, 'targeting_reference_count': int, 'updated_at': string|\DateTimeInterface, 'version': int, ...}|object, 'previous_attributes'?: array{'assigned_bundle_count'?: int|null, 'assigned_product_count'?: int|null, 'category_id'?: string|null, 'created_at'?: string|\DateTimeInterface|null, 'description'?: string|null, 'external_reference_id'?: string|null, 'handle'?: string|null, 'merchant_id'?: string|null, 'metadata'?: MetadataMapPreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'name'?: string|null, 'status'?: string|null, 'targeting_reference_count'?: int|null, 'updated_at'?: string|\DateTimeInterface|null, 'version'?: int|null, ...}|object}|object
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
    /** The resource change or condition this event announces. Value enum: "category.updated".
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

<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $api_version
 * @property-read string|\DateTimeInterface $created_at
 * @property-read array{'actor'?: ReturnActorInput|array<array-key, mixed>|\stdClass, 'object': array{'archived_reason': string|null, 'available_points': int, 'created_at': string|\DateTimeInterface, 'customer_id': string, 'enrolled_at': string|\DateTimeInterface, 'last_activity_at': string|\DateTimeInterface|null, 'lifetime_points': int, 'loyalty_account_id': string, 'loyalty_program_id': string, 'metadata': MetadataMapInput|array<array-key, mixed>|\stdClass, 'points_balance': int, 'reserved_points': int, 'status': string, 'updated_at': string|\DateTimeInterface, 'version': int, ...}|object, 'previous_attributes'?: array{'archived_reason'?: string|null, 'available_points'?: int|null, 'created_at'?: string|\DateTimeInterface|null, 'customer_id'?: string|null, 'enrolled_at'?: string|\DateTimeInterface|null, 'last_activity_at'?: string|\DateTimeInterface|null, 'lifetime_points'?: int|null, 'loyalty_account_id'?: string|null, 'loyalty_program_id'?: string|null, 'metadata'?: MetadataMapPreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'points_balance'?: int|null, 'reserved_points'?: int|null, 'status'?: string|null, 'updated_at'?: string|\DateTimeInterface|null, 'version'?: int|null, ...}|object}|object $data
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
final class LoyaltyAccountArchivedMerchantEventInput extends Model {
    /** @param array{'api_version': string, 'created_at': string|\DateTimeInterface, 'data': array{'actor'?: ReturnActorInput|array<array-key, mixed>|\stdClass, 'object': array{'archived_reason': string|null, 'available_points': int, 'created_at': string|\DateTimeInterface, 'customer_id': string, 'enrolled_at': string|\DateTimeInterface, 'last_activity_at': string|\DateTimeInterface|null, 'lifetime_points': int, 'loyalty_account_id': string, 'loyalty_program_id': string, 'metadata': MetadataMapInput|array<array-key, mixed>|\stdClass, 'points_balance': int, 'reserved_points': int, 'status': string, 'updated_at': string|\DateTimeInterface, 'version': int, ...}|object, 'previous_attributes'?: array{'archived_reason'?: string|null, 'available_points'?: int|null, 'created_at'?: string|\DateTimeInterface|null, 'customer_id'?: string|null, 'enrolled_at'?: string|\DateTimeInterface|null, 'last_activity_at'?: string|\DateTimeInterface|null, 'lifetime_points'?: int|null, 'loyalty_account_id'?: string|null, 'loyalty_program_id'?: string|null, 'metadata'?: MetadataMapPreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'points_balance'?: int|null, 'reserved_points'?: int|null, 'status'?: string|null, 'updated_at'?: string|\DateTimeInterface|null, 'version'?: int|null, ...}|object}|object, 'event_source': string, 'event_type': string, 'merchant_id': string, 'mode': string, 'payload_version': int, 'request': array{'id': string, 'idempotency_key'?: string}|object|null, 'sandbox_id'?: string, 'test': bool, 'webhook_event_id': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LoyaltyAccountArchivedMerchantEventInput')); }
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
    /** The resource snapshot recorded for this event and rendered at the delivery API version. actor (Optional): {@see ReturnActorInput}. Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. object (Required): object. The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. object.archived_reason (Required): string or null. Why the account was archived. Null when the account is still open. Value enum: "merchant", "customer_request", "customer_deleted", null. object.available_points (Required): integer. Spendable points. Subtract reserved_points from points_balance and use zero if the result is negative. Format: int64. minimum: 0. object.created_at (Required): string. When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z". object.customer_id (Required): string. The Flint ID of the customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". object.enrolled_at (Required): string. When this account joined the program. Format: date-time. Example: "2026-08-02T16:00:00Z". object.last_activity_at (Required): string or null. When the latest earn or redemption posted. Null when neither has posted. Format: date-time. Example: "2026-08-02T16:00:00Z". object.lifetime_points (Required): integer. The sum of earns and earn reversals, or zero if the sum is negative. Format: int64. minimum: 0. object.loyalty_account_id (Required): string. The Flint ID of the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lya_01KEZF7C00RBTT7GJAWBT2GDH2". object.loyalty_program_id (Required): string. The Flint ID of the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3". object.metadata (Required): {@see MetadataMapInput}. Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them. object.points_balance (Required): integer. The total points in the account, including reserved points. An earn reversal can leave a negative balance. Format: int64. object.reserved_points (Required): integer. Points held for payment in progress. Format: int64. minimum: 0. object.status (Required): string. The account's enrollment status. Value enum: "active", "inactive", "archived". object.updated_at (Required): string. When the account last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required): integer. Persisted version of this resource's owned state. Expanded resources and external observations can change independently. Format: uint64. minimum: 1. previous_attributes (Optional): object. Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. previous_attributes.archived_reason (Optional): string or null. Why the account was archived. Null when the account is still open. Value enum: "merchant", "customer_request", "customer_deleted", null. previous_attributes.archived_reason.anyOf[1] (Value): string. Why the account was archived. Null when the account is still open. Value enum: "merchant", "customer_request", "customer_deleted", null. previous_attributes.archived_reason.anyOf[2] (Value): null. previous_attributes.available_points (Optional): integer or null. Spendable points. Subtract reserved_points from points_balance and use zero if the result is negative. previous_attributes.available_points.anyOf[1] (Value): integer. Spendable points. Subtract reserved_points from points_balance and use zero if the result is negative. Format: int64. minimum: 0. previous_attributes.available_points.anyOf[2] (Value): null. previous_attributes.created_at (Optional): string or null. When the resource was created. previous_attributes.created_at.anyOf[1] (Value): string. When the resource was created. Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.customer_id (Optional): string or null. The Flint ID of the customer. previous_attributes.customer_id.anyOf[1] (Value): string. The Flint ID of the customer. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD". previous_attributes.customer_id.anyOf[2] (Value): null. previous_attributes.enrolled_at (Optional): string or null. When this account joined the program. previous_attributes.enrolled_at.anyOf[1] (Value): string. When this account joined the program. Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.enrolled_at.anyOf[2] (Value): null. previous_attributes.last_activity_at (Optional): string or null. When the latest earn or redemption posted. Null when neither has posted. previous_attributes.last_activity_at.anyOf[1] (Value): string. When the latest earn or redemption posted. Null when neither has posted. Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.last_activity_at.anyOf[2] (Value): null. previous_attributes.lifetime_points (Optional): integer or null. The sum of earns and earn reversals, or zero if the sum is negative. previous_attributes.lifetime_points.anyOf[1] (Value): integer. The sum of earns and earn reversals, or zero if the sum is negative. Format: int64. minimum: 0. previous_attributes.lifetime_points.anyOf[2] (Value): null. previous_attributes.loyalty_account_id (Optional): string or null. The Flint ID of the account. previous_attributes.loyalty_account_id.anyOf[1] (Value): string. The Flint ID of the account. pattern: ^lya_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lya_01KEZF7C00RBTT7GJAWBT2GDH2". previous_attributes.loyalty_account_id.anyOf[2] (Value): null. previous_attributes.loyalty_program_id (Optional): string or null. The Flint ID of the program. previous_attributes.loyalty_program_id.anyOf[1] (Value): string. The Flint ID of the program. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3". previous_attributes.loyalty_program_id.anyOf[2] (Value): null. previous_attributes.metadata (Optional): {@see MetadataMapPreviousAttributesInput} or null. Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules. previous_attributes.metadata.anyOf[1] (Value): {@see MetadataMapPreviousAttributesInput}. previous_attributes.metadata.anyOf[2] (Value): null. previous_attributes.points_balance (Optional): integer or null. The total points in the account, including reserved points. An earn reversal can leave a negative balance. previous_attributes.points_balance.anyOf[1] (Value): integer. The total points in the account, including reserved points. An earn reversal can leave a negative balance. Format: int64. previous_attributes.points_balance.anyOf[2] (Value): null. previous_attributes.reserved_points (Optional): integer or null. Points held for payment in progress. previous_attributes.reserved_points.anyOf[1] (Value): integer. Points held for payment in progress. Format: int64. minimum: 0. previous_attributes.reserved_points.anyOf[2] (Value): null. previous_attributes.status (Optional): string or null. The account's enrollment status. Value enum: "active", "inactive", "archived". previous_attributes.status.anyOf[1] (Value): string. The account's enrollment status. Value enum: "active", "inactive", "archived". previous_attributes.status.anyOf[2] (Value): null. previous_attributes.updated_at (Optional): string or null. When the account last changed. previous_attributes.updated_at.anyOf[1] (Value): string. When the account last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version (Optional): integer or null. Persisted version of this resource's owned state. Expanded resources and external observations can change independently. previous_attributes.version.anyOf[1] (Value): integer. Persisted version of this resource's owned state. Expanded resources and external observations can change independently. Format: uint64. minimum: 1. previous_attributes.version.anyOf[2] (Value): null.
     * @return array{'actor'?: ReturnActorInput|array<array-key, mixed>|\stdClass, 'object': array{'archived_reason': string|null, 'available_points': int, 'created_at': string|\DateTimeInterface, 'customer_id': string, 'enrolled_at': string|\DateTimeInterface, 'last_activity_at': string|\DateTimeInterface|null, 'lifetime_points': int, 'loyalty_account_id': string, 'loyalty_program_id': string, 'metadata': MetadataMapInput|array<array-key, mixed>|\stdClass, 'points_balance': int, 'reserved_points': int, 'status': string, 'updated_at': string|\DateTimeInterface, 'version': int, ...}|object, 'previous_attributes'?: array{'archived_reason'?: string|null, 'available_points'?: int|null, 'created_at'?: string|\DateTimeInterface|null, 'customer_id'?: string|null, 'enrolled_at'?: string|\DateTimeInterface|null, 'last_activity_at'?: string|\DateTimeInterface|null, 'lifetime_points'?: int|null, 'loyalty_account_id'?: string|null, 'loyalty_program_id'?: string|null, 'metadata'?: MetadataMapPreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'points_balance'?: int|null, 'reserved_points'?: int|null, 'status'?: string|null, 'updated_at'?: string|\DateTimeInterface|null, 'version'?: int|null, ...}|object}|object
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
    /** The resource change or condition this event announces. Value enum: "loyalty_account.archived".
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

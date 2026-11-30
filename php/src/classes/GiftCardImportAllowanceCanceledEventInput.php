<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $api_version
 * @property-read string|\DateTimeInterface $created_at
 * @property-read array{'actor'?: ReturnActorInput|array<array-key, mixed>|\stdClass, 'object': array{'amount_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'approved_by_user_id': string, 'canceled_at'?: string|\DateTimeInterface, 'canceled_by_user_id'?: string, 'created_at': string|\DateTimeInterface, 'expires_at': string|\DateTimeInterface, 'gift_card_import_allowance_id': string, 'import_id'?: string, 'remaining_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'status': string, 'used_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'used_up_at'?: string|\DateTimeInterface, ...}|object, 'previous_attributes'?: array{'amount_money'?: MoneyValuePreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'approved_by_user_id'?: string|null, 'canceled_at'?: string|\DateTimeInterface|null, 'canceled_by_user_id'?: string|null, 'created_at'?: string|\DateTimeInterface|null, 'expires_at'?: string|\DateTimeInterface|null, 'gift_card_import_allowance_id'?: string|null, 'import_id'?: string|null, 'remaining_money'?: MoneyValuePreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'status'?: string|null, 'used_money'?: MoneyValuePreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'used_up_at'?: string|\DateTimeInterface|null, ...}|object}|object $data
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
final class GiftCardImportAllowanceCanceledEventInput extends Model {
    /** @param array{'api_version': string, 'created_at': string|\DateTimeInterface, 'data': array{'actor'?: ReturnActorInput|array<array-key, mixed>|\stdClass, 'object': array{'amount_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'approved_by_user_id': string, 'canceled_at'?: string|\DateTimeInterface, 'canceled_by_user_id'?: string, 'created_at': string|\DateTimeInterface, 'expires_at': string|\DateTimeInterface, 'gift_card_import_allowance_id': string, 'import_id'?: string, 'remaining_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'status': string, 'used_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'used_up_at'?: string|\DateTimeInterface, ...}|object, 'previous_attributes'?: array{'amount_money'?: MoneyValuePreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'approved_by_user_id'?: string|null, 'canceled_at'?: string|\DateTimeInterface|null, 'canceled_by_user_id'?: string|null, 'created_at'?: string|\DateTimeInterface|null, 'expires_at'?: string|\DateTimeInterface|null, 'gift_card_import_allowance_id'?: string|null, 'import_id'?: string|null, 'remaining_money'?: MoneyValuePreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'status'?: string|null, 'used_money'?: MoneyValuePreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'used_up_at'?: string|\DateTimeInterface|null, ...}|object}|object, 'event_source': string, 'event_type': string, 'merchant_id': string, 'mode': string, 'payload_version': int, 'request': array{'id': string, 'idempotency_key'?: string}|object|null, 'sandbox_id'?: string, 'test': bool, 'webhook_event_id': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('GiftCardImportAllowanceCanceledEventInput')); }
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
    /** The resource snapshot recorded for this event and rendered at the delivery API version. actor (Optional): {@see ReturnActorInput}. Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. object (Required): object. The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. object.amount_money (Required): {@see MoneyValueInput}. The amount approved, in USD. Monetary amount represented as integer minor units plus an ISO 4217 currency code. object.approved_by_user_id (Required): string. The Dashboard user who approved the allowance. Example: "usr_01KEZF7C00YC8757ZYP9727JM0". object.canceled_at (Optional): string. When the allowance was canceled or replaced. Present when status is canceled. Format: date-time. Example: "2026-08-02T16:00:00Z". object.canceled_by_user_id (Optional): string. The Dashboard user who canceled the allowance or approved its replacement. Present when status is canceled. Example: "usr_01KEZF7C00YC8757ZYP9727JM0". object.created_at (Required): string. When the allowance was approved and became available. Format: date-time. Example: "2026-08-02T16:00:00Z". object.expires_at (Required): string. The exclusive end of the approved window. Format: date-time. Example: "2026-08-02T16:00:00Z". object.gift_card_import_allowance_id (Required): string. The unique ID of this approval. Example: "gcia_01KEZF7C00BNW626J5KDAZ1886". object.import_id (Optional): string. The waiting import this allowance was approved for, when present. Example: "imp_01KEZF7C001SNC628JC5FXZ3KT". object.remaining_money (Required): {@see MoneyValueInput}. The unused amount in USD while active. Zero after the allowance ends. Monetary amount represented as integer minor units plus an ISO 4217 currency code. object.status (Required): string. The current status. The allowance reads as expired once its window ends. Value enum: "active", "used_up", "expired", "canceled". object.used_money (Required): {@see MoneyValueInput}. The value already drawn from this allowance, in USD. Monetary amount represented as integer minor units plus an ISO 4217 currency code. object.used_up_at (Optional): string. When the allowance was fully drawn. Present when status is used_up. Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes (Optional): object. Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. previous_attributes.amount_money (Optional): {@see MoneyValuePreviousAttributesInput} or null. The amount approved, in USD. previous_attributes.amount_money.anyOf[1] (Value): {@see MoneyValuePreviousAttributesInput}. previous_attributes.amount_money.anyOf[2] (Value): null. previous_attributes.approved_by_user_id (Optional): string or null. The Dashboard user who approved the allowance. previous_attributes.approved_by_user_id.anyOf[1] (Value): string. The Dashboard user who approved the allowance. Example: "usr_01KEZF7C00YC8757ZYP9727JM0". previous_attributes.approved_by_user_id.anyOf[2] (Value): null. previous_attributes.canceled_at (Optional): string or null. When the allowance was canceled or replaced. Present when status is canceled. previous_attributes.canceled_at.anyOf[1] (Value): string. When the allowance was canceled or replaced. Present when status is canceled. Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.canceled_at.anyOf[2] (Value): null. previous_attributes.canceled_by_user_id (Optional): string or null. The Dashboard user who canceled the allowance or approved its replacement. Present when status is canceled. previous_attributes.canceled_by_user_id.anyOf[1] (Value): string. The Dashboard user who canceled the allowance or approved its replacement. Present when status is canceled. Example: "usr_01KEZF7C00YC8757ZYP9727JM0". previous_attributes.canceled_by_user_id.anyOf[2] (Value): null. previous_attributes.created_at (Optional): string or null. When the allowance was approved and became available. previous_attributes.created_at.anyOf[1] (Value): string. When the allowance was approved and became available. Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.expires_at (Optional): string or null. The exclusive end of the approved window. previous_attributes.expires_at.anyOf[1] (Value): string. The exclusive end of the approved window. Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.expires_at.anyOf[2] (Value): null. previous_attributes.gift_card_import_allowance_id (Optional): string or null. The unique ID of this approval. previous_attributes.gift_card_import_allowance_id.anyOf[1] (Value): string. The unique ID of this approval. Example: "gcia_01KEZF7C00BNW626J5KDAZ1886". previous_attributes.gift_card_import_allowance_id.anyOf[2] (Value): null. previous_attributes.import_id (Optional): string or null. The waiting import this allowance was approved for, when present. previous_attributes.import_id.anyOf[1] (Value): string. The waiting import this allowance was approved for, when present. Example: "imp_01KEZF7C001SNC628JC5FXZ3KT". previous_attributes.import_id.anyOf[2] (Value): null. previous_attributes.remaining_money (Optional): {@see MoneyValuePreviousAttributesInput} or null. The unused amount in USD while active. Zero after the allowance ends. previous_attributes.remaining_money.anyOf[1] (Value): {@see MoneyValuePreviousAttributesInput}. previous_attributes.remaining_money.anyOf[2] (Value): null. previous_attributes.status (Optional): string or null. The current status. The allowance reads as expired once its window ends. Value enum: "active", "used_up", "expired", "canceled". previous_attributes.status.anyOf[1] (Value): string. The current status. The allowance reads as expired once its window ends. Value enum: "active", "used_up", "expired", "canceled". previous_attributes.status.anyOf[2] (Value): null. previous_attributes.used_money (Optional): {@see MoneyValuePreviousAttributesInput} or null. The value already drawn from this allowance, in USD. previous_attributes.used_money.anyOf[1] (Value): {@see MoneyValuePreviousAttributesInput}. previous_attributes.used_money.anyOf[2] (Value): null. previous_attributes.used_up_at (Optional): string or null. When the allowance was fully drawn. Present when status is used_up. previous_attributes.used_up_at.anyOf[1] (Value): string. When the allowance was fully drawn. Present when status is used_up. Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.used_up_at.anyOf[2] (Value): null.
     * @return array{'actor'?: ReturnActorInput|array<array-key, mixed>|\stdClass, 'object': array{'amount_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'approved_by_user_id': string, 'canceled_at'?: string|\DateTimeInterface, 'canceled_by_user_id'?: string, 'created_at': string|\DateTimeInterface, 'expires_at': string|\DateTimeInterface, 'gift_card_import_allowance_id': string, 'import_id'?: string, 'remaining_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'status': string, 'used_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'used_up_at'?: string|\DateTimeInterface, ...}|object, 'previous_attributes'?: array{'amount_money'?: MoneyValuePreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'approved_by_user_id'?: string|null, 'canceled_at'?: string|\DateTimeInterface|null, 'canceled_by_user_id'?: string|null, 'created_at'?: string|\DateTimeInterface|null, 'expires_at'?: string|\DateTimeInterface|null, 'gift_card_import_allowance_id'?: string|null, 'import_id'?: string|null, 'remaining_money'?: MoneyValuePreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'status'?: string|null, 'used_money'?: MoneyValuePreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'used_up_at'?: string|\DateTimeInterface|null, ...}|object}|object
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
    /** The resource change or condition this event announces. Value enum: "gift_card_import_allowance.canceled".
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

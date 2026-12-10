<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $api_version
 * @property-read string|\DateTimeInterface $created_at
 * @property-read array{'actor'?: ReturnActorInput|array<array-key, mixed>|\stdClass, 'object': array{'created_at': string|\DateTimeInterface, 'delivery'?: GiftCardNotificationDeliveryInput|array<array-key, mixed>|\stdClass, 'gift_card_id': string, 'gift_card_notification_id': string, 'recipient': GiftCardNotificationRecipientInput|array<array-key, mixed>|\stdClass, 'resend_of_notification_id'?: string, 'sent_at'?: string|\DateTimeInterface, 'status': string, 'status_reason': string|null, 'supported_actions': list<string>, 'updated_at': string|\DateTimeInterface, 'version': int, ...}|object, 'previous_attributes'?: array{'created_at'?: string|\DateTimeInterface|null, 'delivery'?: GiftCardNotificationDeliveryPreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'gift_card_id'?: string|null, 'gift_card_notification_id'?: string|null, 'recipient'?: GiftCardNotificationRecipientPreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'resend_of_notification_id'?: string|null, 'sent_at'?: string|\DateTimeInterface|null, 'status'?: string|null, 'status_reason'?: string|null, 'supported_actions'?: list<string>|null, 'updated_at'?: string|\DateTimeInterface|null, 'version'?: int|null, ...}|object}|object $data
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
final class GiftCardNotificationUpdatedMerchantEventInput extends Model {
    /** @param array{'api_version': string, 'created_at': string|\DateTimeInterface, 'data': array{'actor'?: ReturnActorInput|array<array-key, mixed>|\stdClass, 'object': array{'created_at': string|\DateTimeInterface, 'delivery'?: GiftCardNotificationDeliveryInput|array<array-key, mixed>|\stdClass, 'gift_card_id': string, 'gift_card_notification_id': string, 'recipient': GiftCardNotificationRecipientInput|array<array-key, mixed>|\stdClass, 'resend_of_notification_id'?: string, 'sent_at'?: string|\DateTimeInterface, 'status': string, 'status_reason': string|null, 'supported_actions': list<string>, 'updated_at': string|\DateTimeInterface, 'version': int, ...}|object, 'previous_attributes'?: array{'created_at'?: string|\DateTimeInterface|null, 'delivery'?: GiftCardNotificationDeliveryPreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'gift_card_id'?: string|null, 'gift_card_notification_id'?: string|null, 'recipient'?: GiftCardNotificationRecipientPreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'resend_of_notification_id'?: string|null, 'sent_at'?: string|\DateTimeInterface|null, 'status'?: string|null, 'status_reason'?: string|null, 'supported_actions'?: list<string>|null, 'updated_at'?: string|\DateTimeInterface|null, 'version'?: int|null, ...}|object}|object, 'event_source': string, 'event_type': string, 'merchant_id': string, 'mode': string, 'payload_version': int, 'request': array{'id': string, 'idempotency_key'?: string}|object|null, 'sandbox_id'?: string, 'test': bool, 'webhook_event_id': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('GiftCardNotificationUpdatedMerchantEventInput')); }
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
    /** The resource snapshot recorded for this event and rendered at the delivery API version. actor (Optional): {@see ReturnActorInput}. Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. object (Required): object. The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. object.created_at (Required): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.delivery (Optional): {@see GiftCardNotificationDeliveryInput}. Included on notification retrieval. Contains the most recent sending attempts and delivery events, newest first. A failed attempt describes the send call; use notification.status to determine whether acceptance remains unconfirmed. Delivery history of a gift card notification email: its send attempts and delivery events, and whether more of each exist. object.gift_card_id (Required): string. ID of the gift card the notification is about. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG". object.gift_card_notification_id (Required): string. Unique identifier for this gift card notification, prefixed `gcn_`. Example: "gcn_01KEZF7C0023FN0HF9GH34RZA1". object.recipient (Required): {@see GiftCardNotificationRecipientInput}. Who the notification is sent to. Who receives a gift card notification: their `email`, optional `name` and `message`, and an optional `send_at` time. object.resend_of_notification_id (Optional): string. ID of the earlier notification this one sends again. Example: "ntf_01KEZF7C00X0DP9KT950FYXHQ1". object.sent_at (Optional): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.status (Required): string. Where sending the notification stands. Read `delivery` for the attempts and email events behind it. Value enum: "scheduled", "pending", "sent", "failed", "unconfirmed", "canceled". object.status_reason (Required): string or null. Why the notification has its current status. credential_rotated means code rotation canceled an unsent notification for the previous code. merchant_not_ready means Flint canceled the email because the merchant's account couldn't send live email to buyers when it was due. Null when no reason applies. Value enum: "credential_rotated", "merchant_not_ready", null. object.supported_actions (Required): Array of string. Lifecycle actions accepted for this notification's stored state, independent of the caller's credentials. Empty when none are available. [] enum: "cancel". object.supported_actions[] (Value): string.  Value enum: "cancel". object.updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required): integer. Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write. Format: int64. previous_attributes (Optional): object. Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. previous_attributes.created_at (Optional): string or null. RFC3339 timestamp. previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.delivery (Optional): {@see GiftCardNotificationDeliveryPreviousAttributesInput} or null. Included on notification retrieval. Contains the most recent sending attempts and delivery events, newest first. A failed attempt describes the send call; use notification.status to determine whether acceptance remains unconfirmed. previous_attributes.delivery.anyOf[1] (Value): {@see GiftCardNotificationDeliveryPreviousAttributesInput}. previous_attributes.delivery.anyOf[2] (Value): null. previous_attributes.gift_card_id (Optional): string or null. ID of the gift card the notification is about. previous_attributes.gift_card_id.anyOf[1] (Value): string. ID of the gift card the notification is about. Example: "gc_01KEZF7C00RT1618WYBM1Y94CG". previous_attributes.gift_card_id.anyOf[2] (Value): null. previous_attributes.gift_card_notification_id (Optional): string or null. Unique identifier for this gift card notification, prefixed `gcn_`. previous_attributes.gift_card_notification_id.anyOf[1] (Value): string. Unique identifier for this gift card notification, prefixed `gcn_`. Example: "gcn_01KEZF7C0023FN0HF9GH34RZA1". previous_attributes.gift_card_notification_id.anyOf[2] (Value): null. previous_attributes.recipient (Optional): {@see GiftCardNotificationRecipientPreviousAttributesInput} or null. Who the notification is sent to. previous_attributes.recipient.anyOf[1] (Value): {@see GiftCardNotificationRecipientPreviousAttributesInput}. previous_attributes.recipient.anyOf[2] (Value): null. previous_attributes.resend_of_notification_id (Optional): string or null. ID of the earlier notification this one sends again. previous_attributes.resend_of_notification_id.anyOf[1] (Value): string. ID of the earlier notification this one sends again. Example: "ntf_01KEZF7C00X0DP9KT950FYXHQ1". previous_attributes.resend_of_notification_id.anyOf[2] (Value): null. previous_attributes.sent_at (Optional): string or null. RFC3339 timestamp. previous_attributes.sent_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.sent_at.anyOf[2] (Value): null. previous_attributes.status (Optional): string or null. Where sending the notification stands. Read `delivery` for the attempts and email events behind it. Value enum: "scheduled", "pending", "sent", "failed", "unconfirmed", "canceled". previous_attributes.status.anyOf[1] (Value): string. Where sending the notification stands. Read `delivery` for the attempts and email events behind it. Value enum: "scheduled", "pending", "sent", "failed", "unconfirmed", "canceled". previous_attributes.status.anyOf[2] (Value): null. previous_attributes.status_reason (Optional): string or null. Why the notification has its current status. credential_rotated means code rotation canceled an unsent notification for the previous code. merchant_not_ready means Flint canceled the email because the merchant's account couldn't send live email to buyers when it was due. Null when no reason applies. Value enum: "credential_rotated", "merchant_not_ready", null. previous_attributes.status_reason.anyOf[1] (Value): string. Why the notification has its current status. credential_rotated means code rotation canceled an unsent notification for the previous code. merchant_not_ready means Flint canceled the email because the merchant's account couldn't send live email to buyers when it was due. Null when no reason applies. Value enum: "credential_rotated", "merchant_not_ready", null. previous_attributes.status_reason.anyOf[2] (Value): null. previous_attributes.supported_actions (Optional): Array of string or null. Lifecycle actions accepted for this notification's stored state, independent of the caller's credentials. Empty when none are available. [] enum: "cancel". previous_attributes.supported_actions.anyOf[1] (Value): Array of string. Lifecycle actions accepted for this notification's stored state, independent of the caller's credentials. Empty when none are available. [] enum: "cancel". previous_attributes.supported_actions.anyOf[1][] (Value): string.  Value enum: "cancel". previous_attributes.supported_actions.anyOf[2] (Value): null. previous_attributes.updated_at (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value): null. previous_attributes.version (Optional): integer or null. Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write. previous_attributes.version.anyOf[1] (Value): integer. Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write. Format: int64. previous_attributes.version.anyOf[2] (Value): null.
     * @return array{'actor'?: ReturnActorInput|array<array-key, mixed>|\stdClass, 'object': array{'created_at': string|\DateTimeInterface, 'delivery'?: GiftCardNotificationDeliveryInput|array<array-key, mixed>|\stdClass, 'gift_card_id': string, 'gift_card_notification_id': string, 'recipient': GiftCardNotificationRecipientInput|array<array-key, mixed>|\stdClass, 'resend_of_notification_id'?: string, 'sent_at'?: string|\DateTimeInterface, 'status': string, 'status_reason': string|null, 'supported_actions': list<string>, 'updated_at': string|\DateTimeInterface, 'version': int, ...}|object, 'previous_attributes'?: array{'created_at'?: string|\DateTimeInterface|null, 'delivery'?: GiftCardNotificationDeliveryPreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'gift_card_id'?: string|null, 'gift_card_notification_id'?: string|null, 'recipient'?: GiftCardNotificationRecipientPreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'resend_of_notification_id'?: string|null, 'sent_at'?: string|\DateTimeInterface|null, 'status'?: string|null, 'status_reason'?: string|null, 'supported_actions'?: list<string>|null, 'updated_at'?: string|\DateTimeInterface|null, 'version'?: int|null, ...}|object}|object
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
    /** The resource change or condition this event announces. Value enum: "gift_card_notification.updated".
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

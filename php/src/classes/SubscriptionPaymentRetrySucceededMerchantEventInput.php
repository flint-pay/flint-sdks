<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $api_version
 * @property-read string|\DateTimeInterface $created_at
 * @property-read array{'actor'?: ReturnActorInput|array<array-key, mixed>|\stdClass, 'object': array{'completed_at'?: string|\DateTimeInterface, 'created_at': string|\DateTimeInterface, 'idempotency_key': string|null, 'last_payment_error'?: PaymentErrorSummaryInput|array<array-key, mixed>|\stdClass, 'order_id'?: string, 'payment_intent_id'?: string, 'started_at'?: string|\DateTimeInterface, 'status': string, 'subscription_id': string, 'subscription_payment_retry_id': string, 'updated_at': string|\DateTimeInterface, ...}|object, 'previous_attributes'?: array{'completed_at'?: string|\DateTimeInterface|null, 'created_at'?: string|\DateTimeInterface|null, 'idempotency_key'?: string|null, 'last_payment_error'?: PaymentErrorSummaryPreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'order_id'?: string|null, 'payment_intent_id'?: string|null, 'started_at'?: string|\DateTimeInterface|null, 'status'?: string|null, 'subscription_id'?: string|null, 'subscription_payment_retry_id'?: string|null, 'updated_at'?: string|\DateTimeInterface|null, ...}|object}|object $data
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
final class SubscriptionPaymentRetrySucceededMerchantEventInput extends Model {
    /** @param array{'api_version': string, 'created_at': string|\DateTimeInterface, 'data': array{'actor'?: ReturnActorInput|array<array-key, mixed>|\stdClass, 'object': array{'completed_at'?: string|\DateTimeInterface, 'created_at': string|\DateTimeInterface, 'idempotency_key': string|null, 'last_payment_error'?: PaymentErrorSummaryInput|array<array-key, mixed>|\stdClass, 'order_id'?: string, 'payment_intent_id'?: string, 'started_at'?: string|\DateTimeInterface, 'status': string, 'subscription_id': string, 'subscription_payment_retry_id': string, 'updated_at': string|\DateTimeInterface, ...}|object, 'previous_attributes'?: array{'completed_at'?: string|\DateTimeInterface|null, 'created_at'?: string|\DateTimeInterface|null, 'idempotency_key'?: string|null, 'last_payment_error'?: PaymentErrorSummaryPreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'order_id'?: string|null, 'payment_intent_id'?: string|null, 'started_at'?: string|\DateTimeInterface|null, 'status'?: string|null, 'subscription_id'?: string|null, 'subscription_payment_retry_id'?: string|null, 'updated_at'?: string|\DateTimeInterface|null, ...}|object}|object, 'event_source': string, 'event_type': string, 'merchant_id': string, 'mode': string, 'payload_version': int, 'request': array{'id': string, 'idempotency_key'?: string}|object|null, 'sandbox_id'?: string, 'test': bool, 'webhook_event_id': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('SubscriptionPaymentRetrySucceededMerchantEventInput')); }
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
    /** The resource snapshot recorded for this event and rendered at the delivery API version. actor (Optional): {@see ReturnActorInput}. Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. object (Required): object. The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. object.completed_at (Optional): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.created_at (Required): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.idempotency_key (Required): string or null. The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource. Buyer routes return only keys from the buyer's namespace. object.last_payment_error (Optional): {@see PaymentErrorSummaryInput}. Why the retry failed. Present for a recorded payment failure or a temporary card protection refusal before an attempt. A summary of why a payment attempt failed, with a normalized error code, a message, the failure time, and remediation. object.order_id (Optional): string. ID of the renewal order the retry collects. Omitted until Flint records it, which can be after processing starts. Example: "ord_01KEZF7C0054GQKJ142A8X367A". object.payment_intent_id (Optional): string. The payment intent this retry started. Omitted before charging begins or when no payment intent was created. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". object.started_at (Optional): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". object.status (Required): string. Where the retry is. Each value says what it means. Value enum: "pending", "processing", "succeeded", "failed". object.subscription_id (Required): string. ID of the past-due subscription whose payment this retry collects. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". object.subscription_payment_retry_id (Required): string. Unique identifier for this subscription payment retry, prefixed `spr_`. Example: "spr_01KEZF7C00YXMSBXGYEMYDD0AA". object.updated_at (Required): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes (Optional): object. Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events. previous_attributes.completed_at (Optional): string or null. RFC3339 timestamp. previous_attributes.completed_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.completed_at.anyOf[2] (Value): null. previous_attributes.created_at (Optional): string or null. RFC3339 timestamp. previous_attributes.created_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.created_at.anyOf[2] (Value): null. previous_attributes.idempotency_key (Optional): string or null. The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource. Buyer routes return only keys from the buyer's namespace. previous_attributes.idempotency_key.anyOf[1] (Value): string. The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource. Buyer routes return only keys from the buyer's namespace. previous_attributes.idempotency_key.anyOf[2] (Value): null. previous_attributes.last_payment_error (Optional): {@see PaymentErrorSummaryPreviousAttributesInput} or null. Why the retry failed. Present for a recorded payment failure or a temporary card protection refusal before an attempt. previous_attributes.last_payment_error.anyOf[1] (Value): {@see PaymentErrorSummaryPreviousAttributesInput}. previous_attributes.last_payment_error.anyOf[2] (Value): null. previous_attributes.order_id (Optional): string or null. ID of the renewal order the retry collects. Omitted until Flint records it, which can be after processing starts. previous_attributes.order_id.anyOf[1] (Value): string. ID of the renewal order the retry collects. Omitted until Flint records it, which can be after processing starts. Example: "ord_01KEZF7C0054GQKJ142A8X367A". previous_attributes.order_id.anyOf[2] (Value): null. previous_attributes.payment_intent_id (Optional): string or null. The payment intent this retry started. Omitted before charging begins or when no payment intent was created. previous_attributes.payment_intent_id.anyOf[1] (Value): string. The payment intent this retry started. Omitted before charging begins or when no payment intent was created. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". previous_attributes.payment_intent_id.anyOf[2] (Value): null. previous_attributes.started_at (Optional): string or null. RFC3339 timestamp. previous_attributes.started_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.started_at.anyOf[2] (Value): null. previous_attributes.status (Optional): string or null. Where the retry is. Each value says what it means. Value enum: "pending", "processing", "succeeded", "failed". previous_attributes.status.anyOf[1] (Value): string. Where the retry is. Each value says what it means. Value enum: "pending", "processing", "succeeded", "failed". previous_attributes.status.anyOf[2] (Value): null. previous_attributes.subscription_id (Optional): string or null. ID of the past-due subscription whose payment this retry collects. previous_attributes.subscription_id.anyOf[1] (Value): string. ID of the past-due subscription whose payment this retry collects. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". previous_attributes.subscription_id.anyOf[2] (Value): null. previous_attributes.subscription_payment_retry_id (Optional): string or null. Unique identifier for this subscription payment retry, prefixed `spr_`. previous_attributes.subscription_payment_retry_id.anyOf[1] (Value): string. Unique identifier for this subscription payment retry, prefixed `spr_`. Example: "spr_01KEZF7C00YXMSBXGYEMYDD0AA". previous_attributes.subscription_payment_retry_id.anyOf[2] (Value): null. previous_attributes.updated_at (Optional): string or null. RFC3339 timestamp. previous_attributes.updated_at.anyOf[1] (Value): string. RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z". previous_attributes.updated_at.anyOf[2] (Value): null.
     * @return array{'actor'?: ReturnActorInput|array<array-key, mixed>|\stdClass, 'object': array{'completed_at'?: string|\DateTimeInterface, 'created_at': string|\DateTimeInterface, 'idempotency_key': string|null, 'last_payment_error'?: PaymentErrorSummaryInput|array<array-key, mixed>|\stdClass, 'order_id'?: string, 'payment_intent_id'?: string, 'started_at'?: string|\DateTimeInterface, 'status': string, 'subscription_id': string, 'subscription_payment_retry_id': string, 'updated_at': string|\DateTimeInterface, ...}|object, 'previous_attributes'?: array{'completed_at'?: string|\DateTimeInterface|null, 'created_at'?: string|\DateTimeInterface|null, 'idempotency_key'?: string|null, 'last_payment_error'?: PaymentErrorSummaryPreviousAttributesInput|array<array-key, mixed>|\stdClass|null, 'order_id'?: string|null, 'payment_intent_id'?: string|null, 'started_at'?: string|\DateTimeInterface|null, 'status'?: string|null, 'subscription_id'?: string|null, 'subscription_payment_retry_id'?: string|null, 'updated_at'?: string|\DateTimeInterface|null, ...}|object}|object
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
    /** The resource change or condition this event announces. Value enum: "subscription_payment_retry.succeeded".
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

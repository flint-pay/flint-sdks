<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $api_version
 * @property-read string|\DateTimeInterface $created_at
 * @property-read array{'actor'?: ReturnActorInput|array<array-key, mixed>|\stdClass, 'object': array{'amount_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'canceled_reason'?: string, 'checkout_session_id'?: string, 'collected_at'?: string|\DateTimeInterface, 'created_at': string|\DateTimeInterface, 'invoice_id'?: string, 'merchant_id': string, 'partner_app_id': string, 'partner_app_install_id': string, 'payment_intent_id': string, 'payment_link_id'?: string, 'platform_fee_id': string, 'platform_fee_rule'?: PlatformFeeRuleInput|array<array-key, mixed>|\stdClass, 'refunded_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'requested_amount_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'reserve_available_at'?: string|\DateTimeInterface, 'reserve_hold_money'?: MoneyValueInput|array<array-key, mixed>|\stdClass, 'status': string, 'subscription_id'?: string, 'updated_at': string|\DateTimeInterface, 'version': int, ...}|object, 'previous_attributes'?: array<array-key, mixed>|\stdClass}|object $data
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
final class PlatformFeeCreatedEventInput extends Model {
    /** @param array{'api_version': string, 'created_at': string|\DateTimeInterface, 'data': array{'actor'?: ReturnActorInput|array<array-key, mixed>|\stdClass, 'object': array{'amount_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'canceled_reason'?: string, 'checkout_session_id'?: string, 'collected_at'?: string|\DateTimeInterface, 'created_at': string|\DateTimeInterface, 'invoice_id'?: string, 'merchant_id': string, 'partner_app_id': string, 'partner_app_install_id': string, 'payment_intent_id': string, 'payment_link_id'?: string, 'platform_fee_id': string, 'platform_fee_rule'?: PlatformFeeRuleInput|array<array-key, mixed>|\stdClass, 'refunded_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'requested_amount_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'reserve_available_at'?: string|\DateTimeInterface, 'reserve_hold_money'?: MoneyValueInput|array<array-key, mixed>|\stdClass, 'status': string, 'subscription_id'?: string, 'updated_at': string|\DateTimeInterface, 'version': int, ...}|object, 'previous_attributes'?: array<array-key, mixed>|\stdClass}|object, 'event_source': string, 'event_type': string, 'merchant_id': string, 'mode': string, 'payload_version': int, 'request': array{'id': string, 'idempotency_key'?: string}|object|null, 'sandbox_id'?: string, 'test': bool, 'webhook_event_id': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PlatformFeeCreatedEventInput')); }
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
    /** The resource snapshot recorded for this event and rendered at the delivery API version. actor (Optional): {@see ReturnActorInput}. Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. object (Required): object. The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields. object.amount_money (Required): {@see MoneyValueInput}. The fee Flint will charge until the payment succeeds, then the fee charged. Flint lowers it at confirm and capture to fit the merchant's cap and Flint's own fees; 0 once canceled. Monetary amount represented as integer minor units plus an ISO 4217 currency code. object.canceled_reason (Optional): string. Why Flint collected no fee. Present only when status is canceled. Can gain values. Value enum: "payment_not_completed", "install_revoked", "install_revoked_by_app", "platform_capability_inactive", "uncollectible". object.checkout_session_id (Optional): string. The checkout session the payment came from. Absent when the fee was sent with the payment itself. Example: "cs_01KEZF7C004JRWFW43H037MQRN". object.collected_at (Optional): string. When Flint collected the fee with the payment. Absent unless status is succeeded. Format: date-time. Example: "2026-08-02T16:00:00Z". object.created_at (Required): string. When the payment's create recorded the fee. Format: date-time. Example: "2026-08-02T16:00:00Z". object.invoice_id (Optional): string. The invoice the payment collected. Example: "inv_01KEZF7C00A5GEBMWHEAJFSAR4". object.merchant_id (Required): string. The installed merchant charged the fee, as on the install. Example: "mer_01KEZF7C00KPYH1DDFPCCX3B6E". object.partner_app_id (Required): string. The partner app that charged the fee. Example: "papp_01KEZF7C00Y8VMXYZ1GNPP3WHV". object.partner_app_install_id (Required): string. The install whose partner app token created the payment. Example: "pinst_01KEZF7C003HVKZR3GZAW6AFAZ". object.payment_intent_id (Required): string. The payment the fee rides on, owned by the installed merchant. After that merchant resets the sandbox the payment was in, the ID no longer resolves. Example: "pi_01KEZF7C00G8H9D509YEV22P7R". object.payment_link_id (Optional): string. The payment link whose checkout made the payment. Example: "pl_01KEZF7C007WDMA5P9BPZ8J2AM". object.platform_fee_id (Required): string. Unique identifier for the platform fee, the payment intent's platform_fee.platform_fee_id. Example: "pfee_01KEZF7C00JHAZN19B3MMW0R3A". object.platform_fee_rule (Optional): {@see PlatformFeeRuleInput}. The rule that priced this fee, as it stood when the payment was created. The rule that sets the platform fee for each payment. object.refunded_money (Required): {@see MoneyValueInput}. The fee debited from the platform for returns so far, including opted-in payment refunds and returns of the whole application fee. Matches the platform ledger, including returns awaiting completion; reversals reduce the total. 0 when nothing has been debited. Monetary amount represented as integer minor units plus an ISO 4217 currency code. object.requested_amount_money (Required): {@see MoneyValueInput}. The amount sent in platform_fee or, for a fee priced by a rule, the latest positive amount the rule calculated before applying the merchant's cap and Flint's fees. The rule can recalculate this amount at confirmation and capture. Monetary amount represented as integer minor units plus an ISO 4217 currency code. object.reserve_available_at (Optional): string. The scheduled release time of the held share. In test mode, this is the later of one day after the collection day ends in UTC and the time the fee funds become available. Absent until the fee posts, when nothing was held, or in test mode until the funds availability time is known. Flint sends platform_fee.updated when the date appears. Refunds can release their proportional share early. Format: date-time. Example: "2026-08-02T16:00:00Z". object.reserve_hold_money (Optional): {@see MoneyValueInput}. The share of the fee Flint held in your reserve when it posted the fee to your ledger. Absent until then. The original collection snapshot: refunds release their proportional share early, and loss coverage draws on the reserve as a whole. Read PlatformFeeBalance.reserve_money for what is held now. Setting it sends no event. Monetary amount represented as integer minor units plus an ISO 4217 currency code. object.status (Required): string. Where the fee stands. canceled is final. Value enum: "pending", "succeeded", "canceled". object.subscription_id (Optional): string. The subscription associated with the payment. Example: "sub_01KEZF7C00BVRE8YDBXQB74BBM". object.updated_at (Required): string. When the fee last changed. Format: date-time. Example: "2026-08-02T16:00:00Z". object.version (Required): integer. Persisted version of this resource's owned state. Expanded resources and external observations can change independently. Format: uint64. minimum: 1. previous_attributes (Optional): object. Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.
     * @return array{'actor'?: ReturnActorInput|array<array-key, mixed>|\stdClass, 'object': array{'amount_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'canceled_reason'?: string, 'checkout_session_id'?: string, 'collected_at'?: string|\DateTimeInterface, 'created_at': string|\DateTimeInterface, 'invoice_id'?: string, 'merchant_id': string, 'partner_app_id': string, 'partner_app_install_id': string, 'payment_intent_id': string, 'payment_link_id'?: string, 'platform_fee_id': string, 'platform_fee_rule'?: PlatformFeeRuleInput|array<array-key, mixed>|\stdClass, 'refunded_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'requested_amount_money': MoneyValueInput|array<array-key, mixed>|\stdClass, 'reserve_available_at'?: string|\DateTimeInterface, 'reserve_hold_money'?: MoneyValueInput|array<array-key, mixed>|\stdClass, 'status': string, 'subscription_id'?: string, 'updated_at': string|\DateTimeInterface, 'version': int, ...}|object, 'previous_attributes'?: array<array-key, mixed>|\stdClass}|object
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
    /** The resource change or condition this event announces. Value enum: "platform_fee.created".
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

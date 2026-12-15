<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $api_version
 * @property-read string $created_at
 * @property-read SubscriptionDeliveryActionRequiredMerchantEventData $data
 * @property-read string $event_source
 * @property-read string $event_type
 * @property-read string $merchant_id
 * @property-read string $mode
 * @property-read int $payload_version
 * @property-read SubscriptionDeliveryActionRequiredMerchantEventRequest|null $request
 * @property-read ?string $sandbox_id
 * @property-read bool $test
 * @property-read string $webhook_event_id
 * Presence-aware response; omitted optional fields return null. */
final class SubscriptionDeliveryActionRequiredMerchantEvent extends Model {
    /** @param array{'api_version': string, 'created_at': string, 'data': object{'actor'?: mixed, 'object': \stdClass, 'previous_attributes'?: object{'billing_anchor_day'?: mixed, 'billing_hold'?: mixed, 'billing_interval'?: mixed, 'billing_interval_count'?: mixed, 'billing_interval_options'?: mixed, 'billing_schedule_owner'?: mixed, 'billing_schedule_waiting_started_at'?: mixed, 'cancel_at_period_end'?: mixed, 'canceled_at'?: mixed, 'cancellation_details'?: mixed, 'cancellation_reason'?: mixed, 'checkout_session_id'?: mixed, 'client_reference'?: mixed, 'completed_cycles'?: mixed, 'contract_end_at'?: mixed, 'contract_start_at'?: mixed, 'created_at'?: mixed, 'current_period_end_at'?: mixed, 'current_period_start_at'?: mixed, 'customer'?: mixed, 'customer_id'?: mixed, 'deliveries_per_period'?: mixed, 'delivery'?: mixed, 'delivery_hold'?: mixed, 'delivery_interval'?: mixed, 'delivery_interval_count'?: mixed, 'early_termination_fee_money'?: mixed, 'end_after'?: mixed, 'expires_at'?: mixed, 'external_reference_id'?: mixed, 'gift_recipient'?: mixed, 'has_replacement_renewal_card'?: mixed, 'idempotency_key'?: mixed, 'inventory_wait'?: mixed, 'is_awaiting_billing_schedule'?: mixed, 'last_payment_error'?: mixed, 'line_items'?: mixed, 'merchant_id'?: mixed, 'metadata'?: mixed, 'missed_billing_at'?: mixed, 'next_billing_at'?: mixed, 'next_delivery_at'?: mixed, 'next_retry_at'?: mixed, 'open_renewal_order_id'?: mixed, 'outstanding_money'?: mixed, 'pause_reason'?: mixed, 'paused_at'?: mixed, 'paused_delivery_hold'?: mixed, 'payment_link_id'?: mixed, 'payment_method'?: mixed, 'payment_method_due_at'?: mixed, 'payment_method_id'?: mixed, 'platform_fee_rule'?: mixed, 'promotions'?: mixed, 'prorate_first_period'?: mixed, 'recurring_subtotal_money'?: mixed, 'remaining_cycles'?: mixed, 'remaining_prepaid_deliveries'?: mixed, 'resume_requested_at'?: mixed, 'scheduled_cancel_at'?: mixed, 'scheduled_plan_change'?: mixed, 'scheduled_promotions'?: mixed, 'scheduled_resume_at'?: mixed, 'service_location'?: mixed, 'starts_at'?: mixed, 'status'?: mixed, 'subscription_id'?: mixed, 'subscription_plan'?: mixed, 'subscription_plan_id'?: mixed, 'supported_actions'?: mixed, 'tax'?: mixed, 'terms_type'?: mixed, 'test_clock_id'?: mixed, 'trial_end_at'?: mixed, 'upcoming_delivery_hold'?: mixed, 'updated_at'?: mixed, 'version'?: mixed}}, 'event_source': string, 'event_type': string, 'merchant_id': string, 'mode': string, 'payload_version': int, 'request': object{'id': string, 'idempotency_key'?: string}|null, 'sandbox_id'?: string, 'test': bool, 'webhook_event_id': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('SubscriptionDeliveryActionRequiredMerchantEvent')); }
    /** API version used to render this delivery attempt. The older of the event version and the endpoint version when the attempt runs, with default resolved to the merchant pin. Format: date.
     * @return string
     */
    public function getApiVersion(): string { return $this->get('api_version'); }
    public function hasApiVersion(): bool { return $this->has('api_version'); }
    /** When Flint recorded the event. Format: date-time.
     * @return string
     */
    public function getCreatedAt(): string { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** The resource snapshot recorded for this event and rendered at the delivery API version.
     * @return SubscriptionDeliveryActionRequiredMerchantEventData
     */
    public function getData(): SubscriptionDeliveryActionRequiredMerchantEventData { return $this->get('data'); }
    public function hasData(): bool { return $this->has('data'); }
    /** The origin of the event. Selects the webhook envelope and the fields in source. Value enum: "merchant".
     * @return string
     */
    public function getEventSource(): string { return $this->get('event_source'); }
    public function hasEventSource(): bool { return $this->has('event_source'); }
    /** The resource change or condition this event announces. Value enum: "subscription.delivery_action_required".
     * @return string
     */
    public function getEventType(): string { return $this->get('event_type'); }
    public function hasEventType(): bool { return $this->has('event_type'); }
    /** ID of the merchant this resource belongs to.
     * @return string
     */
    public function getMerchantId(): string { return $this->get('merchant_id'); }
    public function hasMerchantId(): bool { return $this->has('merchant_id'); }
    /** Environment used for this resource or request. Value enum: "test", "live".
     * @return string
     */
    public function getMode(): string { return $this->get('mode'); }
    public function hasMode(): bool { return $this->has('mode'); }
    /** 2 for every current event. 1 only for an event queued before 2026-10-16 and delivered afterwards, which keeps its previous data shape. Value enum: 1, 2.
     * @return int
     */
    public function getPayloadVersion(): int { return $this->get('payload_version'); }
    public function hasPayloadVersion(): bool { return $this->has('payload_version'); }
    /** The originating request. `null` when the event has no originating request ID.
     * @return SubscriptionDeliveryActionRequiredMerchantEventRequest|null
     */
    public function getRequest(): SubscriptionDeliveryActionRequiredMerchantEventRequest|null { return $this->get('request'); }
    public function hasRequest(): bool { return $this->has('request'); }
    /** Public sandbox ID for this event. Present exactly when mode is test; omitted in live mode.
     * @return ?string
     */
    public function getSandboxId(): ?string { return $this->get('sandbox_id'); }
    public function hasSandboxId(): bool { return $this->has('sandbox_id'); }
    /** true for a synthetic event sent from the test-events endpoint, false otherwise.
     * @return bool
     */
    public function getTest(): bool { return $this->get('test'); }
    public function hasTest(): bool { return $this->has('test'); }
    /** Stable ID of the recorded webhook event, shared by its delivery attempts.
     * @return string
     */
    public function getWebhookEventId(): string { return $this->get('webhook_event_id'); }
    public function hasWebhookEventId(): bool { return $this->has('webhook_event_id'); }
}

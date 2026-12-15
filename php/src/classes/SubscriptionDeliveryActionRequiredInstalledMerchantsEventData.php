<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?SubscriptionDeliveryActionRequiredInstalledMerchantsEventDataActor $actor
 * @property-read SubscriptionDeliveryActionRequiredInstalledMerchantsEventDataObject $object
 * @property-read ?SubscriptionDeliveryActionRequiredInstalledMerchantsEventDataPreviousAttributes $previous_attributes
 * Presence-aware response; omitted optional fields return null. */
final class SubscriptionDeliveryActionRequiredInstalledMerchantsEventData extends Model {
    /** @param array{'actor'?: mixed, 'object': \stdClass, 'previous_attributes'?: object{'billing_anchor_day'?: mixed, 'billing_hold'?: mixed, 'billing_interval'?: mixed, 'billing_interval_count'?: mixed, 'billing_interval_options'?: mixed, 'billing_schedule_owner'?: mixed, 'billing_schedule_waiting_started_at'?: mixed, 'cancel_at_period_end'?: mixed, 'canceled_at'?: mixed, 'cancellation_details'?: mixed, 'cancellation_reason'?: mixed, 'checkout_session_id'?: mixed, 'client_reference'?: mixed, 'completed_cycles'?: mixed, 'contract_end_at'?: mixed, 'contract_start_at'?: mixed, 'created_at'?: mixed, 'current_period_end_at'?: mixed, 'current_period_start_at'?: mixed, 'customer'?: mixed, 'customer_id'?: mixed, 'deliveries_per_period'?: mixed, 'delivery'?: mixed, 'delivery_hold'?: mixed, 'delivery_interval'?: mixed, 'delivery_interval_count'?: mixed, 'early_termination_fee_money'?: mixed, 'end_after'?: mixed, 'expires_at'?: mixed, 'external_reference_id'?: mixed, 'gift_recipient'?: mixed, 'has_replacement_renewal_card'?: mixed, 'idempotency_key'?: mixed, 'inventory_wait'?: mixed, 'is_awaiting_billing_schedule'?: mixed, 'last_payment_error'?: mixed, 'line_items'?: mixed, 'merchant_id'?: mixed, 'metadata'?: mixed, 'missed_billing_at'?: mixed, 'next_billing_at'?: mixed, 'next_delivery_at'?: mixed, 'next_retry_at'?: mixed, 'open_renewal_order_id'?: mixed, 'outstanding_money'?: mixed, 'pause_reason'?: mixed, 'paused_at'?: mixed, 'paused_delivery_hold'?: mixed, 'payment_link_id'?: mixed, 'payment_method'?: mixed, 'payment_method_due_at'?: mixed, 'payment_method_id'?: mixed, 'platform_fee_rule'?: mixed, 'promotions'?: mixed, 'prorate_first_period'?: mixed, 'recurring_subtotal_money'?: mixed, 'remaining_cycles'?: mixed, 'remaining_prepaid_deliveries'?: mixed, 'resume_requested_at'?: mixed, 'scheduled_cancel_at'?: mixed, 'scheduled_plan_change'?: mixed, 'scheduled_promotions'?: mixed, 'scheduled_resume_at'?: mixed, 'service_location'?: mixed, 'starts_at'?: mixed, 'status'?: mixed, 'subscription_id'?: mixed, 'subscription_plan'?: mixed, 'subscription_plan_id'?: mixed, 'supported_actions'?: mixed, 'tax'?: mixed, 'terms_type'?: mixed, 'test_clock_id'?: mixed, 'trial_end_at'?: mixed, 'upcoming_delivery_hold'?: mixed, 'updated_at'?: mixed, 'version'?: mixed}, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('SubscriptionDeliveryActionRequiredInstalledMerchantsEventData')); }
    /** Who caused this event, captured when the change commits. Omitted when the event predates actor attribution or attribution is unavailable. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID.
     * @return ?SubscriptionDeliveryActionRequiredInstalledMerchantsEventDataActor
     */
    public function getActor(): ?SubscriptionDeliveryActionRequiredInstalledMerchantsEventDataActor { return $this->get('actor'); }
    public function hasActor(): bool { return $this->has('actor'); }
    /** The affected public resource without expansions, client authority fields, or fields computed for an individual caller. The resource snapshot, without expansions. Webhooks omit no additional fields.
     * @return SubscriptionDeliveryActionRequiredInstalledMerchantsEventDataObject
     */
    public function getObject(): SubscriptionDeliveryActionRequiredInstalledMerchantsEventDataObject { return $this->get('object'); }
    public function hasObject(): bool { return $this->has('object'); }
    /** Previous values of changed top-level fields in data.object, at this delivery's API version. Nested changes include the whole previous top-level value. A value is null when the field was absent before the change. Omitted when Flint did not record the previous state, including synthetic test events.
     * @return ?SubscriptionDeliveryActionRequiredInstalledMerchantsEventDataPreviousAttributes
     */
    public function getPreviousAttributes(): ?SubscriptionDeliveryActionRequiredInstalledMerchantsEventDataPreviousAttributes { return $this->get('previous_attributes'); }
    public function hasPreviousAttributes(): bool { return $this->has('previous_attributes'); }
}

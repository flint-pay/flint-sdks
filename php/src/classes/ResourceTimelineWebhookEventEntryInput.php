<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read array{'actor_id'?: string, 'actor_type': string, ...}|object|null $actor
 * @property-read string $api_request_log_id
 * @property-read ResourceReferenceInput|array<array-key, mixed>|\stdClass $attributed_resource
 * @property-read list<ResourceTimelineFieldChangeInput|array<array-key, mixed>|\stdClass> $changes
 * @property-read string $entry_type
 * @property-read string $event_type
 * @property-read PaymentActivityActorInput|array<array-key, mixed>|\stdClass $initiator
 * @property-read string|\DateTimeInterface $occurred_at
 * @property-read string $request_id
 * @property-read string $resource_timeline_entry_id
 * @property-read string $webhook_event_id
 * Presence-aware input; omitted fields throw when accessed. */
final class ResourceTimelineWebhookEventEntryInput extends Model {
    /** @param array{'actor': array{'actor_id'?: string, 'actor_type': string, ...}|object|null, 'api_request_log_id'?: string, 'attributed_resource'?: ResourceReferenceInput|array<array-key, mixed>|\stdClass, 'changes'?: list<ResourceTimelineFieldChangeInput|array<array-key, mixed>|\stdClass>, 'entry_type': string, 'event_type': string, 'initiator'?: PaymentActivityActorInput|array<array-key, mixed>|\stdClass, 'occurred_at': string|\DateTimeInterface, 'request_id'?: string, 'resource_timeline_entry_id': string, 'webhook_event_id': string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ResourceTimelineWebhookEventEntryInput')); }
    /** Who caused the change, captured with the event. Null when the event predates actor attribution, its payload has been redacted, its resource type does not record an actor, or attribution is unavailable. Uses the same actor model as returns. anyOf[1] (Value): {@see ReturnActorInput}. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID. anyOf[2] (Value): null.
     * @return array{'actor_id'?: string, 'actor_type': string, ...}|object|null
     * @throws SdkError When actor is omitted; use hasActor() or valueOrDefault().
     */
    public function getActor(): mixed { return $this->get('actor'); }
    public function hasActor(): bool { return $this->has('actor'); }
    /** ID of the API request log associated with this event. Omitted when no request log is associated. Example: "rlog_01KEZF7C008XJCH6BHA224X46F".
     * @return string
     * @throws SdkError When api_request_log_id is omitted; use hasApiRequestLogId() or valueOrDefault().
     */
    public function getApiRequestLogId(): string { return $this->get('api_request_log_id'); }
    public function hasApiRequestLogId(): bool { return $this->has('api_request_log_id'); }
    /** The related activation, product variant, or return resolution described by this event. A reference to another resource by `resource_type` and `resource_id`.
     * @return ResourceReferenceInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When attributed_resource is omitted; use hasAttributedResource() or valueOrDefault().
     */
    public function getAttributedResource(): mixed { return $this->get('attributed_resource'); }
    public function hasAttributedResource(): bool { return $this->has('attributed_resource'); }
    /** Recorded before-and-after values for selected product, delivery option, return, and payment link fields. For payment links, Flint records changes to the `name`, `description`, `status`, `sales_start_at`, `sales_end_at`, `inactive_message`, `redirects.success_url`, `donation_min_amount_money`, and `donation_max_amount_money` fields. A null value means the field was unset. [] (Value): {@see ResourceTimelineFieldChangeInput}. The recorded before and after values of one field.
     * @return list<ResourceTimelineFieldChangeInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When changes is omitted; use hasChanges() or valueOrDefault().
     */
    public function getChanges(): array { return $this->get('changes'); }
    public function hasChanges(): bool { return $this->has('changes'); }
    /** Always `webhook_event` for this kind of entry. Value enum: "webhook_event".
     * @return string
     * @throws SdkError When entry_type is omitted; use hasEntryType() or valueOrDefault().
     */
    public function getEntryType(): string { return $this->get('entry_type'); }
    public function hasEntryType(): bool { return $this->has('entry_type'); }
    /** Type of webhook event recorded for this resource. Value enum: "api_key.created", "api_key.revoked", "api_key.updated", "balance.updated", "balance_transaction.created", "balance_transaction.updated", "bundle.archived", "bundle.created", "bundle.updated", "category.created", "category.deleted", "category.updated", "checkout_session.closed", "checkout_session.created", "checkout_session.expired", "checkout_session.invalidated", "checkout_session.paid", "checkout_session.partially_paid", "checkout_session.placed", "checkout_session.updated", "credit_note.balance_updated", "credit_note.created", "credit_note.issued", "credit_note.updated", "credit_note.voided", "credit_note_allocation.created", "credit_note_allocation.reversed", "custom_domain.archived", "custom_domain.updated", "customer.created", "customer.deleted", "customer.updated", "customer_deletion_request.completed", "customer_deletion_request.created", "customer_deletion_request.failed", "customer_deletion_request.processing", "customer_deletion_request.rejected", "customer_email_preferences.updated", "delivery_location_set.archived", "delivery_location_set.created", "delivery_location_set.updated", "delivery_method.activated", "delivery_method.archived", "delivery_method.created", "delivery_method.deactivated", "delivery_method.updated", "delivery_profile.archived", "delivery_profile.created", "delivery_profile.updated", "delivery_rate_callback.activated", "delivery_rate_callback.archived", "delivery_rate_callback.created", "delivery_rate_callback.deactivated", "delivery_rate_callback.updated", "delivery_revocation.created", "delivery_selection.committed", "delivery_zone.archived", "delivery_zone.created", "delivery_zone.updated", "dispute.created", "dispute.inquiry_closed", "dispute.lost", "dispute.needs_response", "dispute.prevented", "dispute.updated", "dispute.won", "environment_grant.created", "environment_grant.revoked", "environment_grant.updated", "fraud_warning.created", "fraud_warning.updated", "fulfillment.canceled", "fulfillment.completed", "fulfillment.created", "fulfillment.failed", "fulfillment.updated", "fulfillment_event.created", "gift_card.created", "gift_card.updated", "gift_card_import_allowance.canceled", "gift_card_import_allowance.created", "gift_card_import_allowance.expired", "gift_card_import_allowance.used_up", "gift_card_load.created", "gift_card_load.updated", "gift_card_notification.created", "gift_card_notification.updated", "gift_card_redemption.created", "gift_card_redemption.updated", "gift_card_transaction.created", "import.canceled", "import.completed", "inventory_count.applied", "inventory_count.updated", "inventory_level.shortage_detected", "inventory_level.updated", "inventory_receipt.created", "inventory_reservation.action_required", "inventory_reservation.at_risk", "inventory_reservation.closed", "inventory_reservation.committed", "inventory_reservation.consumed", "inventory_reservation.created", "inventory_reservation.hold_expired", "inventory_reservation.released", "inventory_reservation.updated", "inventory_transfer.closed", "inventory_transfer.departed", "inventory_transfer.lost", "inventory_transfer.received", "inventory_transfer.returned", "inventory_transfer.updated", "invoice.collection_block_resolved", "invoice.collection_blocked", "invoice.created", "invoice.credited", "invoice.issue_failed", "invoice.issued", "invoice.late_fee_assessed", "invoice.late_fee_due", "invoice.late_fee_waived", "invoice.marked_uncollectible", "invoice.overdue", "invoice.paid", "invoice.partially_paid", "invoice.partially_refunded", "invoice.refunded", "invoice.reminder_due", "invoice.reopened", "invoice.sent", "invoice.updated", "invoice.voided", "invoice_delivery_attempt.failed", "invoice_delivery_attempt.sent", "invoice_delivery_attempt.suppressed", "invoice_manual_payment.created", "invoice_manual_payment.reversed", "invoice_payment_attempt.canceled", "invoice_payment_attempt.expired", "invoice_payment_attempt.failed", "invoice_payment_attempt.processing", "invoice_payment_attempt.succeeded", "license_key.created", "license_key.disabled", "license_key.expired", "license_key.updated", "license_key_activation.created", "license_key_activation.released", "license_key_pool.archived", "license_key_pool.created", "license_key_pool.low_stock", "license_key_pool.out_of_stock", "license_key_pool.updated", "loyalty_account.archived", "loyalty_account.created", "loyalty_account.updated", "loyalty_program.archived", "loyalty_program.created", "loyalty_program.updated", "loyalty_reward.archived", "loyalty_reward.created", "loyalty_reward.updated", "loyalty_transaction.created", "merchant.readiness_updated", "merchant.updated", "merchant_billing_balance.updated", "merchant_billing_invoice.issued", "merchant_billing_invoice.updated", "modifier_group.archived", "modifier_group.created", "modifier_group.updated", "modifier_set.archived", "modifier_set.created", "modifier_set.updated", "order.closed", "order.created", "order.inventory_exception_created", "order.inventory_exception_resolved", "order.paid", "order.partially_paid", "order.partially_refunded", "order.placed_on_account", "order.refunded", "order.updated", "order_edit.canceled", "order_edit.completed", "order_edit.created", "order_edit.updated", "package.created", "package.updated", "partner_app.platform_approved", "partner_app.platform_limited", "partner_app.platform_rejected", "partner_app.updated", "partner_app_install.created", "partner_app_install.permissions_updated", "partner_app_install.revoked", "partner_app_install.updated", "payment_intent.authorization_expiring", "payment_intent.canceled", "payment_intent.created", "payment_intent.expired", "payment_intent.fulfillment_hold_updated", "payment_intent.payment_failed", "payment_intent.processing", "payment_intent.requires_action", "payment_intent.requires_capture", "payment_intent.succeeded", "payment_intent.updated", "payment_link.created", "payment_link.updated", "payment_method.activated", "payment_method.archived", "payment_method.failed", "payment_method.updated", "payment_review.closed", "payment_review.opened", "payment_review.reopened", "payment_split.canceled", "payment_split.created", "payment_split.failed", "payment_split.succeeded", "payment_split.updated", "payout.canceled", "payout.created", "payout.failed", "payout.reversed", "payout.succeeded", "payout.updated", "payout_destination.archived", "payout_destination.created", "payout_destination.disabled", "payout_destination.updated", "payout_settings.updated", "platform_fee.canceled", "platform_fee.created", "platform_fee.succeeded", "platform_fee.updated", "platform_fee_payout.created", "platform_fee_payout.failed", "platform_fee_payout.succeeded", "price_list.archived", "price_list.created", "price_list.updated", "product.archived", "product.created", "product.updated", "product_variant.archived", "product_variant.created", "product_variant.updated", "promotion.archived", "promotion.created", "promotion.updated", "promotion_code.archived", "promotion_code.created", "promotion_code.updated", "reader.archived", "reader.created", "reader.updated", "refund.created", "refund.failed", "refund.partially_succeeded", "refund.succeeded", "refund.updated", "report.failed", "report.succeeded", "return.canceled", "return.completed", "return.created", "return.decision_recorded", "return.reopened", "return.updated", "return_disposition.created", "return_disposition.updated", "return_inspection.acceptance_decided", "return_inspection.created", "return_inspection.superseded", "return_receipt.created", "return_receipt.superseded", "return_receipt.verified", "return_resolution.created", "return_resolution.updated", "shipment.created", "shipment.updated", "shop.archived", "shop.created", "shop.updated", "subscription.activated", "subscription.canceled", "subscription.cancellation_scheduled", "subscription.created", "subscription.cycle_skipped", "subscription.delivery_action_required", "subscription.delivery_pause_upcoming", "subscription.delivery_updated", "subscription.dunning_exhausted", "subscription.end_upcoming", "subscription.past_due", "subscription.paused", "subscription.payment_succeeded", "subscription.plan_change_canceled", "subscription.plan_change_scheduled", "subscription.plan_changed", "subscription.reactivated", "subscription.renewal_upcoming", "subscription.resumed", "subscription.trial_ending", "subscription.updated", "subscription_delivery_migration.completed", "subscription_payment_retry.created", "subscription_payment_retry.failed", "subscription_payment_retry.succeeded", "tax_calculation_callback.activated", "tax_calculation_callback.archived", "tax_calculation_callback.created", "tax_calculation_callback.deactivated", "tax_calculation_callback.updated", "tax_connection.updated", "test_clock.advancing", "test_clock.archived", "test_clock.created", "test_clock.failed", "test_clock.ready", "ticket.checked_in", "ticket.created", "ticket.updated", "ticket.voided".
     * @return string
     * @throws SdkError When event_type is omitted; use hasEventType() or valueOrDefault().
     */
    public function getEventType(): string { return $this->get('event_type'); }
    public function hasEventType(): bool { return $this->has('event_type'); }
    /** The teammate, API key, or app that initiated the change, when recorded and visible under request-log permissions. The label reflects its current name when available. The teammate, API key, or app that initiated the action.
     * @return PaymentActivityActorInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When initiator is omitted; use hasInitiator() or valueOrDefault().
     */
    public function getInitiator(): mixed { return $this->get('initiator'); }
    public function hasInitiator(): bool { return $this->has('initiator'); }
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When occurred_at is omitted; use hasOccurredAt() or valueOrDefault().
     */
    public function getOccurredAt(): string|\DateTimeInterface { return $this->get('occurred_at'); }
    public function hasOccurredAt(): bool { return $this->has('occurred_at'); }
    /** Records created before server-minted request IDs keep their original ID. maxLength: 128. Example: "req_01KWM6WAHG3N9Q8T2V5XRZ7C4D".
     * @return string
     * @throws SdkError When request_id is omitted; use hasRequestId() or valueOrDefault().
     */
    public function getRequestId(): string { return $this->get('request_id'); }
    public function hasRequestId(): bool { return $this->has('request_id'); }
    /** ID of this timeline entry. Example: "whev_01KEZF7C00362MS3HV970TRZGS".
     * @return string
     * @throws SdkError When resource_timeline_entry_id is omitted; use hasResourceTimelineEntryId() or valueOrDefault().
     */
    public function getResourceTimelineEntryId(): string { return $this->get('resource_timeline_entry_id'); }
    public function hasResourceTimelineEntryId(): bool { return $this->has('resource_timeline_entry_id'); }
    /** ID of the event being delivered. Example: "whev_01KEZF7C00362MS3HV970TRZGS".
     * @return string
     * @throws SdkError When webhook_event_id is omitted; use hasWebhookEventId() or valueOrDefault().
     */
    public function getWebhookEventId(): string { return $this->get('webhook_event_id'); }
    public function hasWebhookEventId(): bool { return $this->has('webhook_event_id'); }
}

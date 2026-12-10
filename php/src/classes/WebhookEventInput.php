<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $api_request_log_id
 * @property-read string $api_version
 * @property-read string|\DateTimeInterface $created_at
 * @property-read array<array-key, mixed>|\stdClass $data
 * @property-read string $event_source
 * @property-read string $event_type
 * @property-read string $merchant_id
 * @property-read string $mode
 * @property-read string $partner_app_id
 * @property-read int $payload_version
 * @property-read array{'id': string, 'idempotency_key'?: string}|object|null $request
 * @property-read string $resource_id
 * @property-read string $resource_type
 * @property-read string $sandbox_id
 * @property-read WebhookEventSourceInput|array<array-key, mixed>|\stdClass $source
 * @property-read bool $test
 * @property-read string $webhook_event_id
 * Presence-aware input; omitted fields throw when accessed. */
final class WebhookEventInput extends Model {
    /** @param array{'api_request_log_id'?: string, 'api_version': string, 'created_at': string|\DateTimeInterface, 'data'?: array<array-key, mixed>|\stdClass, 'event_source'?: string, 'event_type': string, 'merchant_id'?: string, 'mode'?: string, 'partner_app_id'?: string, 'payload_version'?: int, 'request'?: array{'id': string, 'idempotency_key'?: string}|object|null, 'resource_id'?: string, 'resource_type'?: string, 'sandbox_id'?: string, 'source'?: WebhookEventSourceInput|array<array-key, mixed>|\stdClass, 'test': bool, 'webhook_event_id': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('WebhookEventInput')); }
    /** ID of the API request log associated with the event. Omitted when none is associated. Example: "rlog_01KEZF7C008XJCH6BHA224X46F".
     * @return string
     * @throws SdkError When api_request_log_id is omitted; use hasApiRequestLogId() or valueOrDefault().
     */
    public function getApiRequestLogId(): string { return $this->get('api_request_log_id'); }
    public function hasApiRequestLogId(): bool { return $this->has('api_request_log_id'); }
    /** API version of the event data. Stored data follows the same versioning rules as webhook deliveries. Format: date. Example: "2026-08-02".
     * @return string
     * @throws SdkError When api_version is omitted; use hasApiVersion() or valueOrDefault().
     */
    public function getApiVersion(): string { return $this->get('api_version'); }
    public function hasApiVersion(): bool { return $this->has('api_version'); }
    /** RFC3339 timestamp. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When created_at is omitted; use hasCreatedAt() or valueOrDefault().
     */
    public function getCreatedAt(): string|\DateTimeInterface { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** The delivered envelope's data, including its payload-version-specific shape. Omitted from list responses and from detail responses when the caller lacks read access to the attributed resource or the payload has expired after 14 days.
     * @return array<array-key, mixed>|\stdClass
     * @throws SdkError When data is omitted; use hasData() or valueOrDefault().
     */
    public function getData(): array|object { return $this->get('data'); }
    public function hasData(): bool { return $this->has('data'); }
    /** Envelope discriminator identifying merchant events, partner app lifecycle events, or events forwarded from installed merchants. Value enum: "merchant", "partner_app", "installed_merchants".
     * @return string
     * @throws SdkError When event_source is omitted; use hasEventSource() or valueOrDefault().
     */
    public function getEventSource(): string { return $this->get('event_source'); }
    public function hasEventSource(): bool { return $this->has('event_source'); }
    /** Type of event Flint recorded, using the current event type name. Value enum: "api_key.created", "api_key.revoked", "api_key.updated", "balance.updated", "balance_transaction.created", "balance_transaction.updated", "bundle.archived", "bundle.created", "bundle.updated", "category.created", "category.deleted", "category.updated", "checkout_session.closed", "checkout_session.created", "checkout_session.expired", "checkout_session.invalidated", "checkout_session.paid", "checkout_session.partially_paid", "checkout_session.placed", "checkout_session.updated", "credit_note.balance_updated", "credit_note.created", "credit_note.issued", "credit_note.updated", "credit_note.voided", "credit_note_allocation.created", "credit_note_allocation.reversed", "custom_domain.archived", "custom_domain.updated", "customer.created", "customer.deleted", "customer.updated", "customer_deletion_request.completed", "customer_deletion_request.created", "customer_deletion_request.failed", "customer_deletion_request.processing", "customer_deletion_request.rejected", "customer_email_preferences.updated", "delivery_location_set.archived", "delivery_location_set.created", "delivery_location_set.updated", "delivery_method.activated", "delivery_method.archived", "delivery_method.created", "delivery_method.deactivated", "delivery_method.updated", "delivery_profile.archived", "delivery_profile.created", "delivery_profile.updated", "delivery_rate_callback.activated", "delivery_rate_callback.archived", "delivery_rate_callback.created", "delivery_rate_callback.deactivated", "delivery_rate_callback.updated", "delivery_revocation.created", "delivery_selection.committed", "delivery_zone.archived", "delivery_zone.created", "delivery_zone.updated", "dispute.created", "dispute.inquiry_closed", "dispute.lost", "dispute.needs_response", "dispute.prevented", "dispute.updated", "dispute.won", "environment_grant.created", "environment_grant.revoked", "environment_grant.updated", "fraud_warning.created", "fraud_warning.updated", "fulfillment.canceled", "fulfillment.completed", "fulfillment.created", "fulfillment.failed", "fulfillment.updated", "fulfillment_event.created", "gift_card.created", "gift_card.updated", "gift_card_import_allowance.canceled", "gift_card_import_allowance.created", "gift_card_import_allowance.expired", "gift_card_import_allowance.used_up", "gift_card_load.created", "gift_card_load.updated", "gift_card_notification.created", "gift_card_notification.updated", "gift_card_redemption.created", "gift_card_redemption.updated", "gift_card_transaction.created", "import.canceled", "import.completed", "inventory_count.applied", "inventory_count.updated", "inventory_level.shortage_detected", "inventory_level.updated", "inventory_receipt.created", "inventory_reservation.action_required", "inventory_reservation.at_risk", "inventory_reservation.closed", "inventory_reservation.committed", "inventory_reservation.consumed", "inventory_reservation.created", "inventory_reservation.hold_expired", "inventory_reservation.released", "inventory_reservation.updated", "inventory_transfer.closed", "inventory_transfer.departed", "inventory_transfer.lost", "inventory_transfer.received", "inventory_transfer.returned", "inventory_transfer.updated", "invoice.collection_block_resolved", "invoice.collection_blocked", "invoice.created", "invoice.credited", "invoice.issue_failed", "invoice.issued", "invoice.late_fee_assessed", "invoice.late_fee_due", "invoice.late_fee_waived", "invoice.marked_uncollectible", "invoice.overdue", "invoice.paid", "invoice.partially_paid", "invoice.partially_refunded", "invoice.refunded", "invoice.reminder_due", "invoice.reopened", "invoice.sent", "invoice.updated", "invoice.voided", "invoice_delivery_attempt.failed", "invoice_delivery_attempt.sent", "invoice_delivery_attempt.suppressed", "invoice_manual_payment.created", "invoice_manual_payment.reversed", "invoice_payment_attempt.canceled", "invoice_payment_attempt.expired", "invoice_payment_attempt.failed", "invoice_payment_attempt.processing", "invoice_payment_attempt.succeeded", "license_key.created", "license_key.disabled", "license_key.expired", "license_key.updated", "license_key_activation.created", "license_key_activation.released", "license_key_pool.archived", "license_key_pool.created", "license_key_pool.low_stock", "license_key_pool.out_of_stock", "license_key_pool.updated", "loyalty_account.archived", "loyalty_account.created", "loyalty_account.updated", "loyalty_program.archived", "loyalty_program.created", "loyalty_program.updated", "loyalty_reward.archived", "loyalty_reward.created", "loyalty_reward.updated", "loyalty_transaction.created", "merchant.readiness_updated", "merchant.updated", "merchant_billing_balance.updated", "merchant_billing_invoice.issued", "merchant_billing_invoice.updated", "modifier_group.archived", "modifier_group.created", "modifier_group.updated", "modifier_set.archived", "modifier_set.created", "modifier_set.updated", "order.closed", "order.created", "order.inventory_exception_created", "order.inventory_exception_resolved", "order.paid", "order.partially_paid", "order.partially_refunded", "order.placed_on_account", "order.refunded", "order.updated", "order_edit.canceled", "order_edit.completed", "order_edit.created", "order_edit.updated", "package.created", "package.updated", "partner_app.platform_approved", "partner_app.platform_limited", "partner_app.platform_rejected", "partner_app.updated", "partner_app_install.created", "partner_app_install.permissions_updated", "partner_app_install.revoked", "partner_app_install.updated", "payment_intent.authorization_expiring", "payment_intent.canceled", "payment_intent.created", "payment_intent.expired", "payment_intent.fulfillment_hold_updated", "payment_intent.payment_failed", "payment_intent.processing", "payment_intent.requires_action", "payment_intent.requires_capture", "payment_intent.succeeded", "payment_intent.updated", "payment_link.created", "payment_link.updated", "payment_method.activated", "payment_method.archived", "payment_method.failed", "payment_method.updated", "payment_review.closed", "payment_review.opened", "payment_review.reopened", "payment_split.canceled", "payment_split.created", "payment_split.failed", "payment_split.succeeded", "payment_split.updated", "payout.canceled", "payout.created", "payout.failed", "payout.reversed", "payout.succeeded", "payout.updated", "payout_destination.archived", "payout_destination.created", "payout_destination.disabled", "payout_destination.updated", "payout_settings.updated", "platform_fee.canceled", "platform_fee.created", "platform_fee.succeeded", "platform_fee.updated", "platform_fee_payout.created", "platform_fee_payout.failed", "platform_fee_payout.succeeded", "price_list.archived", "price_list.created", "price_list.updated", "product.archived", "product.created", "product.updated", "product_variant.archived", "product_variant.created", "product_variant.updated", "promotion.archived", "promotion.created", "promotion.updated", "promotion_code.archived", "promotion_code.created", "promotion_code.updated", "reader.archived", "reader.created", "reader.updated", "refund.created", "refund.failed", "refund.partially_succeeded", "refund.succeeded", "refund.updated", "report.failed", "report.succeeded", "return.canceled", "return.completed", "return.created", "return.decision_recorded", "return.reopened", "return.updated", "return_disposition.created", "return_disposition.updated", "return_inspection.acceptance_decided", "return_inspection.created", "return_inspection.superseded", "return_receipt.created", "return_receipt.superseded", "return_receipt.verified", "return_resolution.created", "return_resolution.updated", "shipment.created", "shipment.updated", "shop.archived", "shop.created", "shop.updated", "subscription.activated", "subscription.canceled", "subscription.cancellation_scheduled", "subscription.created", "subscription.cycle_skipped", "subscription.delivery_action_required", "subscription.delivery_pause_upcoming", "subscription.delivery_updated", "subscription.dunning_exhausted", "subscription.end_upcoming", "subscription.past_due", "subscription.paused", "subscription.payment_succeeded", "subscription.plan_change_canceled", "subscription.plan_change_scheduled", "subscription.plan_changed", "subscription.reactivated", "subscription.renewal_upcoming", "subscription.resumed", "subscription.trial_ending", "subscription.updated", "subscription_delivery_migration.completed", "subscription_payment_retry.created", "subscription_payment_retry.failed", "subscription_payment_retry.succeeded", "tax_calculation_callback.activated", "tax_calculation_callback.archived", "tax_calculation_callback.created", "tax_calculation_callback.deactivated", "tax_calculation_callback.updated", "tax_connection.updated", "test_clock.advancing", "test_clock.archived", "test_clock.created", "test_clock.failed", "test_clock.ready", "ticket.checked_in", "ticket.created", "ticket.updated", "ticket.voided".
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
    /** ID of the partner app that owns this partner event. Omitted for merchant events. Example: "papp_01KEZF7C00Y8VMXYZ1GNPP3WHV".
     * @return string
     * @throws SdkError When partner_app_id is omitted; use hasPartnerAppId() or valueOrDefault().
     */
    public function getPartnerAppId(): string { return $this->get('partner_app_id'); }
    public function hasPartnerAppId(): bool { return $this->has('partner_app_id'); }
    /** Envelope payload version. Present only while the stored payload is retained. Value enum: 1, 2.
     * @return int
     * @throws SdkError When payload_version is omitted; use hasPayloadVersion() or valueOrDefault().
     */
    public function getPayloadVersion(): int { return $this->get('payload_version'); }
    public function hasPayloadVersion(): bool { return $this->has('payload_version'); }
    /** Originating request. `null` when the event is synthetic or no originating request ID is recorded. The idempotency key is included only on an authorized detail read while the payload is retained. Omitted for partner events. id (Required): string. Request ID of the request that caused the event. idempotency_key (Optional): string. The Idempotency-Key the originating request sent. Absent when it sent none.
     * @return array{'id': string, 'idempotency_key'?: string}|object|null
     * @throws SdkError When request is omitted; use hasRequest() or valueOrDefault().
     */
    public function getRequest(): array|object|null { return $this->get('request'); }
    public function hasRequest(): bool { return $this->has('request'); }
    /** ID of the resource affected by the event. Omitted when no resource ID is attributed. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * @return string
     * @throws SdkError When resource_id is omitted; use hasResourceId() or valueOrDefault().
     */
    public function getResourceId(): string { return $this->get('resource_id'); }
    public function hasResourceId(): bool { return $this->has('resource_id'); }
    /** Public resource type affected by the event. Omitted when no public resource type is attributed. Example: "order". Value enum: "api_key", "api_request_log", "balance", "balance_transaction", "bundle", "bundle_component", "category", "checkout_session", "checkout_session_customer_verification", "credit_note", "credit_note_allocation", "custom_domain", "customer", "customer_address", "customer_deletion_request", "customer_email_preferences", "customer_session", "customer_tax_exemption", "customer_verification", "delivery_choice_group", "delivery_location_set", "delivery_method", "delivery_profile", "delivery_quote", "delivery_rate", "delivery_rate_callback", "delivery_revocation", "delivery_selection", "delivery_zone", "demo_session", "device", "discount", "dispute", "email_change_request", "environment_grant", "file", "flint_wallet", "flint_wallet_card", "fraud_warning", "fulfillment", "fulfillment_event", "fulfillment_notification", "gift_card", "gift_card_funding_disposition", "gift_card_import_allowance", "gift_card_load", "gift_card_notification", "gift_card_redemption", "gift_card_transaction", "image", "import", "import_entry", "inventory_adjustment", "inventory_allocation_policy", "inventory_allocation_policy_revision", "inventory_count", "inventory_item", "inventory_level", "inventory_movement", "inventory_receipt", "inventory_reservation", "inventory_reservation_line", "inventory_transfer", "inventory_transfer_line", "invoice", "invoice_delivery_attempt", "invoice_late_fee", "invoice_line_item", "invoice_manual_payment", "invoice_payment_attempt", "invoice_payment_term", "license_key", "license_key_activation", "license_key_pool", "license_key_pool_key", "location", "loyalty_account", "loyalty_earning_rule", "loyalty_program", "loyalty_reward", "loyalty_transaction", "merchant", "merchant_billing_balance", "merchant_billing_entry", "merchant_billing_invoice", "merchant_signup", "modifier", "modifier_group", "modifier_set", "notification_contact", "order", "order_charge", "order_edit", "order_line_item", "order_line_item_modifier", "order_payment_attempt", "package", "package_item", "partner_app", "partner_app_credential", "partner_app_install", "payment_attempt", "payment_intent", "payment_link", "payment_link_custom_field", "payment_link_line_item", "payment_method", "payment_method_domain", "payment_review", "payment_split", "payout", "payout_destination", "payout_settings", "platform_fee", "platform_fee_balance_transaction", "platform_fee_payout", "price_list", "price_list_price", "product", "product_option", "product_option_value", "product_variant", "promotion", "promotion_code", "purchase_refund_allocation", "reader", "refund", "refund_allocation", "refund_line_item_adjustment", "remembered_buyer", "report", "report_download", "return", "return_activity", "return_disposition", "return_inspection", "return_inspection_line_item", "return_line_item", "return_policy", "return_policy_revision", "return_reason", "return_receipt", "return_receipt_line_item", "return_resolution", "risk_list", "risk_list_item", "risk_rule", "sandbox", "settings", "shipment", "shop", "shop_listing", "subscription", "subscription_delivery_migration", "subscription_line_item", "subscription_offer", "subscription_payment_retry", "subscription_plan", "subscription_plan_line_item", "tax_calculation_callback", "tax_connection", "tax_registration", "test_clock", "ticket", "user", "webhook_delivery", "webhook_endpoint", "webhook_event", "workload_identity".
     * @return string
     * @throws SdkError When resource_type is omitted; use hasResourceType() or valueOrDefault().
     */
    public function getResourceType(): string { return $this->get('resource_type'); }
    public function hasResourceType(): bool { return $this->has('resource_type'); }
    /** Public sandbox ID for this event. Present exactly when mode is test; omitted in live mode. Example: "test_01KEZF7C00JC77HTMTB2XHNPE0".
     * @return string
     * @throws SdkError When sandbox_id is omitted; use hasSandboxId() or valueOrDefault().
     */
    public function getSandboxId(): string { return $this->get('sandbox_id'); }
    public function hasSandboxId(): bool { return $this->has('sandbox_id'); }
    /** Partner envelope source. Present only for partner events while the stored payload is retained. The merchant and partner app install the event concerns. Environment fields are present for installed-merchant events.
     * @return WebhookEventSourceInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When source is omitted; use hasSource() or valueOrDefault().
     */
    public function getSource(): mixed { return $this->get('source'); }
    public function hasSource(): bool { return $this->has('source'); }
    /** Whether this is a synthetic event created to test an endpoint; independent of live or test mode.
     * @return bool
     * @throws SdkError When test is omitted; use hasTest() or valueOrDefault().
     */
    public function getTest(): bool { return $this->get('test'); }
    public function hasTest(): bool { return $this->has('test'); }
    /** Unique identifier for this webhook event, prefixed `whev_`. Example: "whev_01KEZF7C00362MS3HV970TRZGS".
     * @return string
     * @throws SdkError When webhook_event_id is omitted; use hasWebhookEventId() or valueOrDefault().
     */
    public function getWebhookEventId(): string { return $this->get('webhook_event_id'); }
    public function hasWebhookEventId(): bool { return $this->has('webhook_event_id'); }
}

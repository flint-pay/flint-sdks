<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   created_by?: string, // Filter by the exact ID of the API key, user, partner app, or workload identity that created the endpoint. Unknown IDs return an empty list.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'active'|'inactive'|'deleted'>, // Filter by status. Omitted, the list leaves out deleted rows; name deleted to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   event_sources?: list<'merchant'|'partner_app'|'installed_merchants'>, // Filter by webhook endpoint event sources. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   partner_app_id?: string, // Filter by partner app ID for partner-source webhook endpoints.
 *   partner_app_install_id?: string, // Exact-match filter on partner_app_install_id.
 * }
 * @phpstan-type WebhookSigningMethod 'jwt'|'hmac'
 * @phpstan-type CreateWebhookEndpointRequest array{
 *   api_version?: string, // Set default to follow the merchant default, or a supported YYYY-MM-DD version to pin this endpoint. Omission pins the API version this create request is served at (Flint-Version, or the merchant default when the header is absent). Null is not accepted.
 *   description?: string, // Your description of this endpoint. `null` is the same as omitting the field.
 *   enabled_events: list<string>, // Event types to deliver. Send ["*"] for every type the endpoint's event_sources deliver, including types added later; * must be the only entry and is not available with installed_merchants. At least one entry is required. Use only current event type names; previous and removed names are rejected. Stored subscriptions map previous names permanently and drop removed names on read. See the [changelog](/changelog).
 *   event_sources?: list<'merchant'|'partner_app'|'installed_merchants'>, // Event sources this endpoint receives. Defaults to merchant. Use partner_app for app lifecycle events and installed_merchants for events from merchants that installed the partner app.
 *   installed_merchant_modes?: list<'test'|'live'>, // Modes of installed-merchant events this endpoint receives. Required when event_sources includes installed_merchants and omitted otherwise. Partner app lifecycle events are delivered regardless of these modes.
 *   partner_app_id?: string, // Partner app that owns partner_app or installed_merchants event sources.
 *   partner_app_install_id?: string, // Links this endpoint to a connected app's install. Revoking the install, or its grant for this endpoint's environment, deletes the endpoint. The install must be active and authorized for this environment. Set only at creation; it never changes. Omit for an endpoint not tied to an app. Endpoints created by a linked key are linked to the same install. At most 25 endpoints may link to one install in each environment.
 *   signing_methods?: list<WebhookSigningMethod>, // Methods Flint uses to sign deliveries. Defaults to jwt. Including hmac issues a shared secret returned once.
 *   status?: 'active'|'inactive', // Whether this endpoint receives events. Defaults to active.
 *   url: string, // Public HTTPS URL to receive webhook deliveries.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Optional configuration version last read by the caller.
 * }
 * @phpstan-type UpdateWebhookEndpointRequest array{
 *   api_version?: string, // Set default to follow the merchant default, or a supported YYYY-MM-DD version to pin this endpoint. Omit to leave unchanged. Null is not accepted. Upgrading an explicit pin offers a rollback for 30 days. Switching between a pin and default clears the offer.
 *   description?: string|null, // Endpoint description. Omit to leave unchanged; null clears it. Send null to clear it.
 *   enabled_events?: list<string>, // Event types to deliver. Send ["*"] for every type the endpoint's event_sources deliver, including types added later; * must be the only entry and is not available with installed_merchants. At least one entry is required. Use only current event type names; previous and removed names are rejected. Stored subscriptions map previous names permanently and drop removed names on read. See the [changelog](/changelog).
 *   event_sources?: list<'merchant'|'partner_app'|'installed_merchants'>, // Event sources this endpoint receives. Defaults to merchant. Use partner_app for app lifecycle events and installed_merchants for events from merchants that installed the partner app.
 *   expected_api_version?: string, // Apply api_version only if this matches the resource's current api_version. A mismatch returns HTTP 409. Requires api_version; null is not accepted.
 *   expected_version?: int, // Resource version last read by the caller. Required when enabled_events, event_sources, installed_merchant_modes, or signing_methods is present, including an empty array. Optional for scalar updates.
 *   installed_merchant_modes?: list<'test'|'live'>, // Modes of installed-merchant events this endpoint receives. Required when event_sources includes installed_merchants and omitted otherwise. Partner app lifecycle events are delivered regardless of these modes.
 *   partner_app_id?: string, // Partner app that owns partner_app or installed_merchants event sources.
 *   signing_methods?: list<WebhookSigningMethod>, // Replaces the signing methods. Removing hmac deletes all shared secrets. Adding hmac when no secret exists issues the first secret and returns it once in this response. Omit to leave unchanged.
 *   status?: 'active'|'inactive', // Whether this endpoint receives events. Setting inactive suppresses pending deliveries. Omit to leave unchanged.
 *   url?: string, // Public HTTPS URL to receive webhook deliveries. Omit to leave unchanged.
 * }
 * @phpstan-type RotateWebhookSecretRequest array{
 *   expected_version?: int, // Version last read from the resource returned in `data` (the primary resource for a result object). The write fails with `VERSION_CONFLICT` if it has changed. Requiredness depends on the operation and fields being changed.
 *   expire_previous_secret_at?: string|\DateTimeInterface, // When the replaced secret stops signing. Omit for a 24-hour overlap; send a time at or before now to stop it immediately. Must be no later than 7 days from now. Null is not accepted.
 * }
 * @phpstan-type SignWebhookEndpointDeliveryRequest array{
 *   webhook_event_id: string, // Retained merchant event in the endpoint's sandbox. The endpoint must subscribe to its event type.
 * }
 * @phpstan-type CreateWebhookTestEventRequest array{
 *   event_type: 'api_key.created'|'api_key.revoked'|'api_key.updated'|'balance.updated'|'balance_transaction.created'|'balance_transaction.updated'|'bundle.archived'|'bundle.created'|'bundle.updated'|'category.created'|'category.deleted'|'category.updated'|'checkout_session.closed'|'checkout_session.created'|'checkout_session.expired'|'checkout_session.invalidated'|'checkout_session.paid'|'checkout_session.partially_paid'|'checkout_session.placed'|'checkout_session.updated'|'credit_note.balance_updated'|'credit_note.created'|'credit_note.issued'|'credit_note.updated'|'credit_note.voided'|'credit_note_allocation.created'|'credit_note_allocation.reversed'|'custom_domain.archived'|'custom_domain.updated'|'customer.created'|'customer.deleted'|'customer.updated'|'customer_deletion_request.completed'|'customer_deletion_request.created'|'customer_deletion_request.failed'|'customer_deletion_request.processing'|'customer_deletion_request.rejected'|'customer_email_preferences.updated'|'delivery_location_set.archived'|'delivery_location_set.created'|'delivery_location_set.updated'|'delivery_method.activated'|'delivery_method.archived'|'delivery_method.created'|'delivery_method.deactivated'|'delivery_method.updated'|'delivery_profile.archived'|'delivery_profile.created'|'delivery_profile.updated'|'delivery_rate_callback.activated'|'delivery_rate_callback.archived'|'delivery_rate_callback.created'|'delivery_rate_callback.deactivated'|'delivery_rate_callback.updated'|'delivery_revocation.created'|'delivery_selection.committed'|'delivery_zone.archived'|'delivery_zone.created'|'delivery_zone.updated'|'dispute.created'|'dispute.inquiry_closed'|'dispute.lost'|'dispute.needs_response'|'dispute.prevented'|'dispute.updated'|'dispute.won'|'environment_grant.created'|'environment_grant.revoked'|'environment_grant.updated'|'fraud_warning.created'|'fraud_warning.updated'|'fulfillment.canceled'|'fulfillment.completed'|'fulfillment.created'|'fulfillment.failed'|'fulfillment.updated'|'fulfillment_event.created'|'gift_card.created'|'gift_card.updated'|'gift_card_import_allowance.canceled'|'gift_card_import_allowance.created'|'gift_card_import_allowance.expired'|'gift_card_import_allowance.used_up'|'gift_card_load.created'|'gift_card_load.updated'|'gift_card_notification.created'|'gift_card_notification.updated'|'gift_card_redemption.created'|'gift_card_redemption.updated'|'gift_card_transaction.created'|'import.canceled'|'import.completed'|'inventory_count.applied'|'inventory_count.updated'|'inventory_level.shortage_detected'|'inventory_level.updated'|'inventory_receipt.created'|'inventory_reservation.action_required'|'inventory_reservation.at_risk'|'inventory_reservation.closed'|'inventory_reservation.committed'|'inventory_reservation.consumed'|'inventory_reservation.created'|'inventory_reservation.hold_expired'|'inventory_reservation.released'|'inventory_reservation.updated'|'inventory_transfer.closed'|'inventory_transfer.departed'|'inventory_transfer.lost'|'inventory_transfer.received'|'inventory_transfer.returned'|'inventory_transfer.updated'|'invoice.collection_block_resolved'|'invoice.collection_blocked'|'invoice.created'|'invoice.credited'|'invoice.issue_failed'|'invoice.issued'|'invoice.late_fee_assessed'|'invoice.late_fee_due'|'invoice.late_fee_waived'|'invoice.marked_uncollectible'|'invoice.overdue'|'invoice.paid'|'invoice.partially_paid'|'invoice.partially_refunded'|'invoice.payment_requested'|'invoice.refunded'|'invoice.reminder_due'|'invoice.reopened'|'invoice.sent'|'invoice.updated'|'invoice.voided'|'invoice_delivery_attempt.failed'|'invoice_delivery_attempt.sent'|'invoice_delivery_attempt.suppressed'|'invoice_manual_payment.created'|'invoice_manual_payment.reversed'|'invoice_payment_attempt.canceled'|'invoice_payment_attempt.expired'|'invoice_payment_attempt.failed'|'invoice_payment_attempt.processing'|'invoice_payment_attempt.succeeded'|'license_key.created'|'license_key.disabled'|'license_key.expired'|'license_key.updated'|'license_key_activation.created'|'license_key_activation.released'|'license_key_pool.archived'|'license_key_pool.created'|'license_key_pool.low_stock'|'license_key_pool.out_of_stock'|'license_key_pool.updated'|'loyalty_account.archived'|'loyalty_account.created'|'loyalty_account.updated'|'loyalty_program.archived'|'loyalty_program.created'|'loyalty_program.updated'|'loyalty_reward.archived'|'loyalty_reward.created'|'loyalty_reward.updated'|'loyalty_transaction.created'|'merchant.readiness_updated'|'merchant.updated'|'merchant_billing_balance.updated'|'merchant_billing_invoice.issued'|'merchant_billing_invoice.updated'|'modifier_group.archived'|'modifier_group.created'|'modifier_group.updated'|'modifier_set.archived'|'modifier_set.created'|'modifier_set.updated'|'order.closed'|'order.created'|'order.inventory_exception_created'|'order.inventory_exception_resolved'|'order.paid'|'order.partially_paid'|'order.partially_refunded'|'order.placed_on_account'|'order.refunded'|'order.updated'|'order_edit.canceled'|'order_edit.completed'|'order_edit.created'|'order_edit.updated'|'package.created'|'package.updated'|'partner_app.platform_approved'|'partner_app.platform_limited'|'partner_app.platform_rejected'|'partner_app.updated'|'partner_app_install.created'|'partner_app_install.permissions_updated'|'partner_app_install.revoked'|'partner_app_install.updated'|'payment_intent.authorization_expiring'|'payment_intent.canceled'|'payment_intent.created'|'payment_intent.expired'|'payment_intent.fulfillment_hold_updated'|'payment_intent.payment_failed'|'payment_intent.processing'|'payment_intent.requires_action'|'payment_intent.requires_capture'|'payment_intent.succeeded'|'payment_intent.updated'|'payment_link.created'|'payment_link.updated'|'payment_method.activated'|'payment_method.archived'|'payment_method.failed'|'payment_method.updated'|'payment_review.closed'|'payment_review.opened'|'payment_review.reopened'|'payment_split.canceled'|'payment_split.created'|'payment_split.failed'|'payment_split.succeeded'|'payment_split.updated'|'payout.canceled'|'payout.created'|'payout.failed'|'payout.reversed'|'payout.succeeded'|'payout.updated'|'payout_destination.archived'|'payout_destination.created'|'payout_destination.disabled'|'payout_destination.updated'|'payout_settings.updated'|'platform_fee.canceled'|'platform_fee.created'|'platform_fee.succeeded'|'platform_fee.updated'|'platform_fee_payout.created'|'platform_fee_payout.failed'|'platform_fee_payout.succeeded'|'price_list.archived'|'price_list.created'|'price_list.updated'|'product.archived'|'product.created'|'product.updated'|'product_variant.archived'|'product_variant.created'|'product_variant.updated'|'promotion.archived'|'promotion.created'|'promotion.updated'|'promotion_code.archived'|'promotion_code.created'|'promotion_code.updated'|'quote.accepted'|'quote.canceled'|'quote.changes_requested'|'quote.created'|'quote.declined'|'quote.expired'|'quote.sent'|'quote.updated'|'reader.archived'|'reader.created'|'reader.updated'|'refund.created'|'refund.failed'|'refund.partially_succeeded'|'refund.succeeded'|'refund.updated'|'report.failed'|'report.succeeded'|'return.canceled'|'return.completed'|'return.created'|'return.decision_recorded'|'return.reopened'|'return.updated'|'return_disposition.created'|'return_disposition.updated'|'return_inspection.acceptance_decided'|'return_inspection.created'|'return_inspection.superseded'|'return_receipt.created'|'return_receipt.superseded'|'return_receipt.verified'|'return_resolution.created'|'return_resolution.updated'|'shipment.created'|'shipment.updated'|'shop.archived'|'shop.created'|'shop.updated'|'subscription.activated'|'subscription.canceled'|'subscription.cancellation_scheduled'|'subscription.created'|'subscription.cycle_skipped'|'subscription.delivery_action_required'|'subscription.delivery_pause_upcoming'|'subscription.delivery_updated'|'subscription.dunning_exhausted'|'subscription.end_upcoming'|'subscription.past_due'|'subscription.paused'|'subscription.payment_succeeded'|'subscription.plan_change_canceled'|'subscription.plan_change_scheduled'|'subscription.plan_changed'|'subscription.reactivated'|'subscription.renewal_upcoming'|'subscription.resumed'|'subscription.trial_ending'|'subscription.updated'|'subscription_delivery_migration.completed'|'subscription_payment_retry.created'|'subscription_payment_retry.failed'|'subscription_payment_retry.succeeded'|'tax_calculation_callback.activated'|'tax_calculation_callback.archived'|'tax_calculation_callback.created'|'tax_calculation_callback.deactivated'|'tax_calculation_callback.updated'|'tax_connection.updated'|'test_clock.advancing'|'test_clock.archived'|'test_clock.created'|'test_clock.failed'|'test_clock.ready'|'ticket.checked_in'|'ticket.created'|'ticket.updated'|'ticket.voided', // Current event type to send. merchant delivers merchant events; partner_app delivers partner lifecycle events; installed_merchants delivers merchant events permitted by the install read scopes. The event catalog lists event_sources for each type.
 * }
 */
final class WebhookEndpoints extends \Flint\Core\Service
{
    /**
     * List webhook endpoints
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\WebhookEndpoint>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/webhook-endpoints', [], $params, null);
    }

    /**
     * Create webhook endpoint
     *
     * @param CreateWebhookEndpointRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\WebhookEndpointWithSecret
    {
        return $this->api->call('POST /v1/webhook-endpoints', [], $params, $idempotencyKey);
    }

    /**
     * Delete webhook endpoint
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $webhookEndpointId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\WebhookEndpoint
    {
        return $this->api->call('DELETE /v1/webhook-endpoints/{webhook_endpoint_id}', [$webhookEndpointId], $params, $idempotencyKey);
    }

    /**
     * Get webhook endpoint
     *
     * @throws \Flint\FlintException
     */
    public function get(string $webhookEndpointId): \Flint\Model\WebhookEndpoint
    {
        return $this->api->call('GET /v1/webhook-endpoints/{webhook_endpoint_id}', [$webhookEndpointId], null, null);
    }

    /**
     * Update webhook endpoint
     *
     * @param UpdateWebhookEndpointRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $webhookEndpointId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\WebhookEndpointWithSecret
    {
        return $this->api->call('PATCH /v1/webhook-endpoints/{webhook_endpoint_id}', [$webhookEndpointId], $params, $idempotencyKey);
    }

    /**
     * Rotate webhook secret
     *
     * @param RotateWebhookSecretRequest $params
     * @throws \Flint\FlintException
     */
    public function rotateSecret(string $webhookEndpointId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\WebhookEndpointWithSecret
    {
        return $this->api->call('POST /v1/webhook-endpoints/{webhook_endpoint_id}/rotate-secret', [$webhookEndpointId], func_num_args() > 1 ? $params : null, $idempotencyKey);
    }

    /**
     * Sign a sandbox webhook delivery
     *
     * @param SignWebhookEndpointDeliveryRequest $params
     * @throws \Flint\FlintException
     */
    public function signDelivery(string $webhookEndpointId, #[\SensitiveParameter] array $params): \Flint\Model\SignedWebhookEndpointDelivery
    {
        return $this->api->call('POST /v1/webhook-endpoints/{webhook_endpoint_id}/sign-delivery', [$webhookEndpointId], $params, null);
    }

    /**
     * Create webhook test event
     *
     * @param CreateWebhookTestEventRequest $params
     * @throws \Flint\FlintException
     */
    public function createTestEvent(string $webhookEndpointId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\WebhookTestEvent
    {
        return $this->api->call('POST /v1/webhook-endpoints/{webhook_endpoint_id}/test-events', [$webhookEndpointId], $params, $idempotencyKey);
    }
}

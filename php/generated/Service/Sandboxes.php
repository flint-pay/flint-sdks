<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   status?: list<'active'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 * }
 * @phpstan-type CreateSandboxRequest array{
 *   access: 'full',
 *   initial_onboarding?: 'complete'|'not_started', // The onboarding state the sandbox starts in, and returns to when you reset it. `complete` prefills a verified test identity; `not_started` leaves requirements due so you can rehearse onboarding.
 *   issue_test_key: true,
 *   name: string, // Name of the new sandbox. Required. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   test_key_expires_at?: string|\DateTimeInterface, // Future RFC 3339 timestamp when the issued test key expires. Allowed only with issue_test_key true. Omit for a key that doesn't expire.
 *   test_key_name?: string, // Name for the issued test key, 1 to 100 characters. Allowed only with issue_test_key true. Defaults to the sandbox name followed by `Test Key`.
 * }|array{
 *   access: 'read_only',
 *   initial_onboarding?: 'complete'|'not_started', // The onboarding state the sandbox starts in, and returns to when you reset it. `complete` prefills a verified test identity; `not_started` leaves requirements due so you can rehearse onboarding.
 *   issue_test_key: true,
 *   name: string, // Name of the new sandbox. Required. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   test_key_expires_at?: string|\DateTimeInterface, // Future RFC 3339 timestamp when the issued test key expires. Allowed only with issue_test_key true. Omit for a key that doesn't expire.
 *   test_key_name?: string, // Name for the issued test key, 1 to 100 characters. Allowed only with issue_test_key true. Defaults to the sandbox name followed by `Test Key`.
 * }|array{
 *   access: 'restricted',
 *   initial_onboarding?: 'complete'|'not_started', // The onboarding state the sandbox starts in, and returns to when you reset it. `complete` prefills a verified test identity; `not_started` leaves requirements due so you can rehearse onboarding.
 *   issue_test_key: true,
 *   name: string, // Name of the new sandbox. Required. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   scopes: list<'accounts.api_keys.read'|'accounts.api_keys.write'|'accounts.devices.read'|'accounts.devices.write'|'accounts.workload_identities.read'|'accounts.workload_identities.write'|'analytics.read'|'checkouts.checkout_sessions.read'|'checkouts.checkout_sessions.write'|'checkouts.payment_links.read'|'checkouts.payment_links.write'|'checkouts.shops.read'|'checkouts.shops.write'|'commerce.bundles.read'|'commerce.bundles.write'|'commerce.catalog.read'|'commerce.catalog.write'|'commerce.credit_notes.read'|'commerce.credit_notes.write'|'commerce.delivery.read'|'commerce.delivery.write'|'commerce.gift_cards.adjustments.write'|'commerce.gift_cards.read'|'commerce.gift_cards.redemptions.write'|'commerce.gift_cards.secrets.write'|'commerce.gift_cards.write'|'commerce.inventory.allocation.write'|'commerce.inventory.policies.write'|'commerce.inventory.read'|'commerce.inventory.write'|'commerce.invoices.read'|'commerce.invoices.write'|'commerce.license_keys.read'|'commerce.license_keys.secrets.write'|'commerce.license_keys.write'|'commerce.loyalty.points.write'|'commerce.loyalty.read'|'commerce.loyalty.write'|'commerce.orders.read'|'commerce.orders.write'|'commerce.products.read'|'commerce.products.write'|'commerce.promotions.read'|'commerce.promotions.write'|'commerce.quotes.read'|'commerce.quotes.write'|'commerce.refunds.read'|'commerce.refunds.tax_overrides.write'|'commerce.refunds.write'|'commerce.returns.operations.write'|'commerce.returns.policies.write'|'commerce.returns.read'|'commerce.returns.reasons.write'|'commerce.returns.resolutions.write'|'commerce.returns.write'|'commerce.subscription_plans.read'|'commerce.subscription_plans.write'|'commerce.subscriptions.read'|'commerce.subscriptions.write'|'commerce.tickets.read'|'commerce.tickets.write'|'customers.read'|'customers.sessions.write'|'customers.write'|'developer.merchant_signups.read'|'developer.merchant_signups.write'|'developer.partner_apps.read'|'developer.partner_apps.write'|'developer.request_logs.read'|'developer.request_logs.self.read'|'developer.resource_timelines.read'|'developer.sandboxes.read'|'developer.sandboxes.write'|'developer.test_clocks.read'|'developer.test_clocks.write'|'merchant_billing.read'|'merchants.account_sessions.write'|'merchants.locations.read'|'merchants.locations.write'|'merchants.onboarding.read'|'merchants.onboarding.write'|'merchants.profile.read'|'merchants.profile.write'|'money_movement.balance_transactions.read'|'money_movement.balances.read'|'money_movement.payment_splits.read'|'money_movement.payout_settings.read'|'money_movement.payout_settings.write'|'money_movement.payouts.read'|'money_movement.payouts.write'|'money_movement.platform_fees.read'|'payments.disputes.read'|'payments.disputes.write'|'payments.payment_intents.read'|'payments.payment_intents.write'|'payments.payment_method_domains.read'|'payments.payment_method_domains.write'|'payments.payment_methods.read'|'payments.payment_methods.write'|'payments.readers.read'|'payments.readers.write'|'reports.read'|'reports.write'|'risk.controls.write'|'risk.read'|'risk.reviews.write'|'settings.read'|'settings.write'|'webhooks.read'|'webhooks.write'>, // The scopes to grant. Required only with access restricted; forbidden with full or read_only. For a test key, use only scopes whose key_modes includes test in x-flint-scopes. The developer.sandboxes.read and developer.sandboxes.write scopes are valid on test keys; developer.partner_apps.read and developer.partner_apps.write are live-only.
 *   test_key_expires_at?: string|\DateTimeInterface, // Future RFC 3339 timestamp when the issued test key expires. Allowed only with issue_test_key true. Omit for a key that doesn't expire.
 *   test_key_name?: string, // Name for the issued test key, 1 to 100 characters. Allowed only with issue_test_key true. Defaults to the sandbox name followed by `Test Key`.
 * }|array{
 *   initial_onboarding?: 'complete'|'not_started', // The onboarding state the sandbox starts in, and returns to when you reset it. `complete` prefills a verified test identity; `not_started` leaves requirements due so you can rehearse onboarding.
 *   issue_test_key?: false,
 *   name: string, // Name of the new sandbox. Required. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 * }
 */
final class Sandboxes extends \Flint\Core\Service
{
    /**
     * List sandboxes
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\Sandbox>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/sandboxes', [], $params, null);
    }

    /**
     * Create sandbox
     *
     * @param CreateSandboxRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\CreateDeveloperSandboxResult
    {
        return $this->api->call('POST /v1/sandboxes', [], $params, $idempotencyKey);
    }

    /**
     * Archive sandbox
     *
     * @throws \Flint\FlintException
     */
    public function delete(string $sandboxId, ?string $idempotencyKey = null): \Flint\Model\Sandbox
    {
        return $this->api->call('DELETE /v1/sandboxes/{sandbox_id}', [$sandboxId], null, $idempotencyKey);
    }

    /**
     * Get sandbox
     *
     * @throws \Flint\FlintException
     */
    public function get(string $sandboxId): \Flint\Model\Sandbox
    {
        return $this->api->call('GET /v1/sandboxes/{sandbox_id}', [$sandboxId], null, null);
    }

    /**
     * Reset sandbox
     *
     * @throws \Flint\FlintException
     */
    public function reset(string $sandboxId, ?string $idempotencyKey = null): \Flint\Model\Sandbox
    {
        return $this->api->call('POST /v1/sandboxes/{sandbox_id}/reset', [$sandboxId], null, $idempotencyKey);
    }
}

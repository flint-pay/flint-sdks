<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Service;

/**
 * @phpstan-type ListParams array{
 *   status?: list<'active'|'inactive'|'archived'>, // Filter by status. Omitted, the list leaves out archived rows; name archived to include them. Values are trimmed and deduplicated in first-seen order; empty or unknown entries are rejected. Values within this filter are ORed; separate filters are ANDed.
 *   page_size?: int, // Maximum number of results to return, from 1 to 100. Defaults to 20.
 *   page_token?: string, // Opaque, signed next_page_token from the previous response, bound to the list and caller. Omit on the first request. You may change `page_size` between pages. Reuse it with the same endpoint, filters, sort, and request context. Do not parse or construct tokens. An altered, invalid, expired, or mismatched token returns a validation error.
 *   sort_by?: 'created_at'|'last_used_at'|'name', // Field to sort by. Defaults to created_at; ties are broken by workload_identity_id.
 *   sort_direction?: 'asc'|'desc', // Sort direction. Defaults to desc.
 *   created_after?: string|\DateTimeInterface, // Inclusive lower bound on created_at.
 *   created_before?: string|\DateTimeInterface, // Exclusive upper bound on created_at.
 *   updated_after?: string|\DateTimeInterface, // Inclusive lower bound on updated_at.
 *   updated_before?: string|\DateTimeInterface, // Exclusive upper bound on updated_at.
 * }
 * @phpstan-type WorkloadIdentityClaimConditionInput array{
 *   claim: string, // Literal top-level scalar claim name. Registered JWT claims are reserved.
 *   match?: 'exact'|'glob', // How `value` is compared with the claim. Defaults to exact.
 *   value: string, // The value the claim must have, not empty. Strings compare as sent, booleans as `true` or `false`, and numbers as canonical decimal text. A claim that is missing, `null`, an array, or an object never matches.
 * }
 * @phpstan-type CreateWorkloadIdentityRequest array{
 *   audience?: string, // Immutable token audience. Defaults to Flint's configured issuer URL when omitted.
 *   claim_conditions?: list<WorkloadIdentityClaimConditionInput>, // Bounded value array, at most 10. Defaults to []. Any glob requires an exact claim condition; shared issuers require tenant pinning.
 *   issuer: string, // Immutable public HTTPS issuer with a DNS host, optional port 443, and no userinfo, query, or fragment. Compared exactly.
 *   name: string, // A label that helps you tell workload identities apart, 1 to 100 characters. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   scopes: list<'accounts.api_keys.read'|'accounts.api_keys.write'|'accounts.devices.read'|'accounts.devices.write'|'accounts.workload_identities.read'|'accounts.workload_identities.write'|'analytics.read'|'checkouts.checkout_sessions.read'|'checkouts.checkout_sessions.write'|'checkouts.payment_links.read'|'checkouts.payment_links.write'|'checkouts.shops.read'|'checkouts.shops.write'|'commerce.bundles.read'|'commerce.bundles.write'|'commerce.catalog.read'|'commerce.catalog.write'|'commerce.credit_notes.read'|'commerce.credit_notes.write'|'commerce.delivery.read'|'commerce.delivery.write'|'commerce.gift_cards.adjustments.write'|'commerce.gift_cards.read'|'commerce.gift_cards.redemptions.write'|'commerce.gift_cards.secrets.write'|'commerce.gift_cards.write'|'commerce.inventory.allocation.write'|'commerce.inventory.policies.write'|'commerce.inventory.read'|'commerce.inventory.write'|'commerce.invoices.read'|'commerce.invoices.write'|'commerce.license_keys.read'|'commerce.license_keys.secrets.write'|'commerce.license_keys.write'|'commerce.loyalty.points.write'|'commerce.loyalty.read'|'commerce.loyalty.write'|'commerce.orders.read'|'commerce.orders.write'|'commerce.products.read'|'commerce.products.write'|'commerce.promotions.read'|'commerce.promotions.write'|'commerce.quotes.read'|'commerce.quotes.write'|'commerce.refunds.read'|'commerce.refunds.tax_overrides.write'|'commerce.refunds.write'|'commerce.returns.operations.write'|'commerce.returns.policies.write'|'commerce.returns.read'|'commerce.returns.reasons.write'|'commerce.returns.resolutions.write'|'commerce.returns.write'|'commerce.subscription_plans.read'|'commerce.subscription_plans.write'|'commerce.subscriptions.read'|'commerce.subscriptions.write'|'commerce.tickets.read'|'commerce.tickets.write'|'customers.read'|'customers.sessions.write'|'customers.write'|'developer.merchant_signups.read'|'developer.merchant_signups.write'|'developer.partner_apps.read'|'developer.partner_apps.write'|'developer.request_logs.read'|'developer.request_logs.self.read'|'developer.resource_timelines.read'|'developer.sandboxes.read'|'developer.sandboxes.write'|'developer.test_clocks.read'|'developer.test_clocks.write'|'merchant_billing.read'|'merchants.account_sessions.write'|'merchants.locations.read'|'merchants.locations.write'|'merchants.onboarding.read'|'merchants.onboarding.write'|'merchants.profile.read'|'merchants.profile.write'|'money_movement.balance_transactions.read'|'money_movement.balances.read'|'money_movement.payment_splits.read'|'money_movement.payout_settings.read'|'money_movement.payout_settings.write'|'money_movement.payouts.read'|'money_movement.payouts.write'|'money_movement.platform_fees.read'|'payments.disputes.read'|'payments.disputes.write'|'payments.payment_intents.read'|'payments.payment_intents.write'|'payments.payment_method_domains.read'|'payments.payment_method_domains.write'|'payments.payment_methods.read'|'payments.payment_methods.write'|'payments.readers.read'|'payments.readers.write'|'reports.read'|'reports.write'|'risk.controls.write'|'risk.read'|'risk.reviews.write'|'settings.read'|'settings.write'|'webhooks.read'|'webhooks.write'>, // Complete scope set to grant. A Dashboard session needs fresh verification to grant scopes outside this list: commerce.products.read, commerce.subscription_plans.read, commerce.bundles.read, commerce.catalog.read. API credentials may grant only scopes they hold in the same environment. Among API credentials, only full-access keys may grant these scopes: accounts.api_keys.write, commerce.gift_cards.secrets.write, accounts.workload_identities.write, commerce.license_keys.secrets.write.
 *   subject: string, // The subject (`sub`) a token must carry, 1 to 1,024 characters. Compared as subject_match says.
 *   subject_match?: 'exact'|'glob', // How `subject` is compared with a token's `sub` claim. Defaults to exact.
 * }
 * @phpstan-type DeleteParams array{
 *   expected_version?: int, // Optional version most recently read.
 * }
 * @phpstan-type UpdateWorkloadIdentityRequest array{
 *   claim_conditions?: list<WorkloadIdentityClaimConditionInput>, // Bounded value array, at most 10. Defaults to []. Any glob requires an exact claim condition; shared issuers require tenant pinning.
 *   expected_version?: int, // Version most recently read. Required when claim_conditions or scopes is supplied; optional for scalar updates.
 *   name?: string, // A label that helps you tell workload identities apart, 1 to 100 characters. Omit to keep the current name. Surrounding whitespace is trimmed before length validation. A supplied value cannot be blank; use null where clearing is supported.
 *   scopes?: list<'accounts.api_keys.read'|'accounts.api_keys.write'|'accounts.devices.read'|'accounts.devices.write'|'accounts.workload_identities.read'|'accounts.workload_identities.write'|'analytics.read'|'checkouts.checkout_sessions.read'|'checkouts.checkout_sessions.write'|'checkouts.payment_links.read'|'checkouts.payment_links.write'|'checkouts.shops.read'|'checkouts.shops.write'|'commerce.bundles.read'|'commerce.bundles.write'|'commerce.catalog.read'|'commerce.catalog.write'|'commerce.credit_notes.read'|'commerce.credit_notes.write'|'commerce.delivery.read'|'commerce.delivery.write'|'commerce.gift_cards.adjustments.write'|'commerce.gift_cards.read'|'commerce.gift_cards.redemptions.write'|'commerce.gift_cards.secrets.write'|'commerce.gift_cards.write'|'commerce.inventory.allocation.write'|'commerce.inventory.policies.write'|'commerce.inventory.read'|'commerce.inventory.write'|'commerce.invoices.read'|'commerce.invoices.write'|'commerce.license_keys.read'|'commerce.license_keys.secrets.write'|'commerce.license_keys.write'|'commerce.loyalty.points.write'|'commerce.loyalty.read'|'commerce.loyalty.write'|'commerce.orders.read'|'commerce.orders.write'|'commerce.products.read'|'commerce.products.write'|'commerce.promotions.read'|'commerce.promotions.write'|'commerce.quotes.read'|'commerce.quotes.write'|'commerce.refunds.read'|'commerce.refunds.tax_overrides.write'|'commerce.refunds.write'|'commerce.returns.operations.write'|'commerce.returns.policies.write'|'commerce.returns.read'|'commerce.returns.reasons.write'|'commerce.returns.resolutions.write'|'commerce.returns.write'|'commerce.subscription_plans.read'|'commerce.subscription_plans.write'|'commerce.subscriptions.read'|'commerce.subscriptions.write'|'commerce.tickets.read'|'commerce.tickets.write'|'customers.read'|'customers.sessions.write'|'customers.write'|'developer.merchant_signups.read'|'developer.merchant_signups.write'|'developer.partner_apps.read'|'developer.partner_apps.write'|'developer.request_logs.read'|'developer.request_logs.self.read'|'developer.resource_timelines.read'|'developer.sandboxes.read'|'developer.sandboxes.write'|'developer.test_clocks.read'|'developer.test_clocks.write'|'merchant_billing.read'|'merchants.account_sessions.write'|'merchants.locations.read'|'merchants.locations.write'|'merchants.onboarding.read'|'merchants.onboarding.write'|'merchants.profile.read'|'merchants.profile.write'|'money_movement.balance_transactions.read'|'money_movement.balances.read'|'money_movement.payment_splits.read'|'money_movement.payout_settings.read'|'money_movement.payout_settings.write'|'money_movement.payouts.read'|'money_movement.payouts.write'|'money_movement.platform_fees.read'|'payments.disputes.read'|'payments.disputes.write'|'payments.payment_intents.read'|'payments.payment_intents.write'|'payments.payment_method_domains.read'|'payments.payment_method_domains.write'|'payments.payment_methods.read'|'payments.payment_methods.write'|'payments.readers.read'|'payments.readers.write'|'reports.read'|'reports.write'|'risk.controls.write'|'risk.read'|'risk.reviews.write'|'settings.read'|'settings.write'|'webhooks.read'|'webhooks.write'>, // Complete scope set to grant. A Dashboard session needs fresh verification to grant scopes outside this list: commerce.products.read, commerce.subscription_plans.read, commerce.bundles.read, commerce.catalog.read. API credentials may grant only scopes they hold in the same environment. Among API credentials, only full-access keys may grant these scopes: accounts.api_keys.write, commerce.gift_cards.secrets.write, accounts.workload_identities.write, commerce.license_keys.secrets.write.
 *   status?: 'active'|'inactive', // Turns the identity on or off. Archiving is a separate DELETE. Omit to keep the current status.
 *   subject?: string, // The subject (`sub`) a token must carry, 1 to 1,024 characters, compared as subject_match says. Omit to keep the current subject.
 *   subject_match?: 'exact'|'glob', // How `subject` is compared with a token's `sub` claim. Omit to keep the current setting.
 * }
 */
final class WorkloadIdentities extends \Flint\Core\Service
{
    /**
     * List workload identities
     *
     * @param ListParams $params
     * @return \Flint\Page<\Flint\Model\WorkloadIdentity>
     * @throws \Flint\FlintException
     */
    public function list(#[\SensitiveParameter] array $params = []): \Flint\Page
    {
        return $this->api->call('GET /v1/workload-identities', [], $params, null);
    }

    /**
     * Create a workload identity
     *
     * @param CreateWorkloadIdentityRequest $params
     * @throws \Flint\FlintException
     */
    public function create(#[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\WorkloadIdentity
    {
        return $this->api->call('POST /v1/workload-identities', [], $params, $idempotencyKey);
    }

    /**
     * Archive a workload identity
     *
     * @param DeleteParams $params
     * @throws \Flint\FlintException
     */
    public function delete(string $workloadIdentityId, #[\SensitiveParameter] array $params = [], ?string $idempotencyKey = null): \Flint\Model\WorkloadIdentity
    {
        return $this->api->call('DELETE /v1/workload-identities/{workload_identity_id}', [$workloadIdentityId], $params, $idempotencyKey);
    }

    /**
     * Get a workload identity
     *
     * @throws \Flint\FlintException
     */
    public function get(string $workloadIdentityId): \Flint\Model\WorkloadIdentity
    {
        return $this->api->call('GET /v1/workload-identities/{workload_identity_id}', [$workloadIdentityId], null, null);
    }

    /**
     * Update a workload identity
     *
     * @param UpdateWorkloadIdentityRequest $params
     * @throws \Flint\FlintException
     */
    public function update(string $workloadIdentityId, #[\SensitiveParameter] array $params, ?string $idempotencyKey = null): \Flint\Model\WorkloadIdentity
    {
        return $this->api->call('PATCH /v1/workload-identities/{workload_identity_id}', [$workloadIdentityId], $params, $idempotencyKey);
    }
}

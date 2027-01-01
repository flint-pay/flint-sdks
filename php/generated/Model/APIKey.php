<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'full'|'read_only'|'restricted'|string $access Key access. Full and read_only resolve from the current scope catalog for the key's mode; restricted holds only its listed scopes. Granting full or read_only requires a freshly verified authorized user session, or a full-access API key in the key's mode or a live full-access key granting a test key.
 * @property-read string $api_key_id Unique identifier for this api key, prefixed `key_`.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read \Flint\Model\ResourceReference|null $created_by Who created this key: the API key or workload identity whose credential made the request, or else the user, including through the Dashboard, a CLI login, or an onboarding session. An API key creator can belong to another mode, such as a live key that creates a sandbox key. Keys a workload token created before Flint recorded workload identity creators name the user who set up that workload identity. Filter the list with `created_by_type` and `created_by_id`. Absent when the creator is unavailable.
 * @property-read string|null $created_by_user_id The user accountable for this key: the user who created it, or who created the API key or workload identity that did. `created_by` names the credential that made the request.
 * @property-read string|null $expires_at RFC3339 timestamp.
 * @property-read string $key_prefix The start of the secret key: its `flint_` mode prefix and the first 8 characters of the random part. It identifies the key in a list without revealing the secret, which only the create response returns.
 * @property-read string|null $last_used_at RFC3339 timestamp.
 * @property-read string $merchant_id ID of the merchant this resource belongs to.
 * @property-read string $name The label the key was given, 1 to 100 characters.
 * @property-read string|null $partner_app_install_id The connected app install this key is linked to. The key is revoked when that install is revoked or loses its grant for this key's environment. Null when the key is unlinked. Never changes.
 * @property-read string|null $revoked_at When this key was revoked, in RFC 3339 format. Present only for revoked keys. For keys revoked before revocation timestamps were recorded, this is the last update time.
 * @property-read string|null $sandbox_id ID of the sandbox this resource belongs to.
 * @property-read list<'accounts.api_keys.read'|'accounts.api_keys.write'|'accounts.devices.read'|'accounts.devices.write'|'accounts.workload_identities.read'|'accounts.workload_identities.write'|'analytics.read'|'checkouts.checkout_sessions.read'|'checkouts.checkout_sessions.write'|'checkouts.payment_links.read'|'checkouts.payment_links.write'|'checkouts.shops.read'|'checkouts.shops.write'|'commerce.bundles.read'|'commerce.bundles.write'|'commerce.catalog.read'|'commerce.catalog.write'|'commerce.credit_notes.read'|'commerce.credit_notes.write'|'commerce.delivery.read'|'commerce.delivery.write'|'commerce.gift_cards.adjustments.write'|'commerce.gift_cards.read'|'commerce.gift_cards.redemptions.write'|'commerce.gift_cards.secrets.write'|'commerce.gift_cards.write'|'commerce.inventory.allocation.write'|'commerce.inventory.policies.write'|'commerce.inventory.read'|'commerce.inventory.write'|'commerce.invoices.read'|'commerce.invoices.write'|'commerce.license_keys.read'|'commerce.license_keys.secrets.write'|'commerce.license_keys.write'|'commerce.loyalty.points.write'|'commerce.loyalty.read'|'commerce.loyalty.write'|'commerce.orders.read'|'commerce.orders.write'|'commerce.products.read'|'commerce.products.write'|'commerce.promotions.read'|'commerce.promotions.write'|'commerce.quotes.read'|'commerce.quotes.write'|'commerce.refunds.read'|'commerce.refunds.tax_overrides.write'|'commerce.refunds.write'|'commerce.returns.operations.write'|'commerce.returns.policies.write'|'commerce.returns.read'|'commerce.returns.reasons.write'|'commerce.returns.resolutions.write'|'commerce.returns.write'|'commerce.subscription_plans.read'|'commerce.subscription_plans.write'|'commerce.subscriptions.read'|'commerce.subscriptions.write'|'commerce.tickets.read'|'commerce.tickets.write'|'customers.read'|'customers.sessions.write'|'customers.write'|'developer.merchant_signups.read'|'developer.merchant_signups.write'|'developer.partner_apps.read'|'developer.partner_apps.write'|'developer.request_logs.read'|'developer.request_logs.self.read'|'developer.resource_timelines.read'|'developer.sandboxes.read'|'developer.sandboxes.write'|'developer.test_clocks.read'|'developer.test_clocks.write'|'merchant_billing.read'|'merchants.account_sessions.write'|'merchants.locations.read'|'merchants.locations.write'|'merchants.onboarding.read'|'merchants.onboarding.write'|'merchants.profile.read'|'merchants.profile.write'|'money_movement.balance_transactions.read'|'money_movement.balances.read'|'money_movement.payment_splits.read'|'money_movement.payout_settings.read'|'money_movement.payout_settings.write'|'money_movement.payouts.read'|'money_movement.payouts.write'|'money_movement.platform_fees.read'|'payments.disputes.read'|'payments.disputes.write'|'payments.payment_intents.read'|'payments.payment_intents.write'|'payments.payment_method_domains.read'|'payments.payment_method_domains.write'|'payments.payment_methods.read'|'payments.payment_methods.write'|'payments.readers.read'|'payments.readers.write'|'reports.read'|'reports.write'|'risk.controls.write'|'risk.read'|'risk.reviews.write'|'settings.read'|'settings.write'|'webhooks.read'|'webhooks.write'|string> $scopes The scopes the key holds now. For full and read_only keys this list grows when Flint adds scopes.
 * @property-read 'active'|'expired'|'revoked'|string $status Current key status. A non-revoked key is expired when expires_at is at or before the current time; otherwise it is active. Revoked keys remain revoked regardless of expires_at.
 * @property-read list<'revoke'|string> $supported_actions Lifecycle actions Flint accepts now. Active and expired keys can be revoked; revoked keys accept none.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Current version of this resource's owned state. Send it as `expected_version` when changing the resource to reject a stale write.
 */
class APIKey extends \Flint\FlintObject
{
    protected const FIELDS = ['access', 'api_key_id', 'created_at', 'created_by', 'created_by_user_id', 'expires_at', 'key_prefix', 'last_used_at', 'merchant_id', 'name', 'partner_app_install_id', 'revoked_at', 'sandbox_id', 'scopes', 'status', 'supported_actions', 'updated_at', 'version'];
    protected const TYPES = [
        'created_by' => \Flint\Model\ResourceReference::class,
    ] + parent::TYPES;
}

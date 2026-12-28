<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<string> $allowed_scopes Every Flint scope the app can hold: the union of required_scopes across the manifest. An install grants only the scopes of the permissions the merchant approves.
 * @property-read string $api_version Default API version for requests without a Flint-Version header. Shared across live and test environments.
 * @property-read string|null $api_version_changed_at RFC3339 timestamp.
 * @property-read string|null $api_version_previous The previous API version after an upgrade. Present for up to 30 days while that version is supported.
 * @property-read string|null $api_version_rollback_expires_at When the 30-day rollback offer expires. Explicit changes to any supported version remain available afterward.
 * @property-read string $client_id Public identifier the app sends as client_id in OAuth authorization and token requests. Doesn't change.
 * @property-read bool $client_secret_enabled Whether the app can authenticate with a client secret. When false, it authenticates with a registered credential.
 * @property-read string|null $client_secret_last_used_at When a client secret last authenticated the app, updated at most once an hour, so it can lag the latest use by up to an hour. `null` when no client secret use has been recorded, including for an app that authenticates only with credentials. It isn't cleared when you disable the secret.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read list<string> $default_requested_permissions IDs of the permissions requested when an authorization request sends no scope. Defaults to every permission in the manifest that isn't optional.
 * @property-read \Flint\Model\PartnerAppMerchantActionRouting|null $merchant_action_routing Present only while a change to merchant_action_url or platform_profile.website_url is waiting to move routing to another registrable domain; omitted otherwise. url is the previous destination emails still use, and expires_at is when routing switches to the current merchant_action_url. While the app had no merchant action URL before the change, this is Flint's own page.
 * @property-read string|null $merchant_action_url Where Flint sends an owner of a merchant this app created through a merchant signup when an email asks them to act, such as to finish verification. Flint adds `flint_*` query parameters. Setting it requests the `create_merchants` platform capability, which merchant signups need. Absent until set.
 * @property-read string $name The app's name, shown to merchants on the consent screen.
 * @property-read string $partner_app_id Unique identifier for this partner app, prefixed `papp_`.
 * @property-read \Flint\Model\PartnerAppPaymentSplits|null $payment_splits The app's declaration that its owner sends splits of the payments it collects to sellers that install the app. Every authorization of the app asks the merchant to approve receiving split funds under these seller terms, and the environment grant records the approval. Declaring it requests the payment_splits platform capability, which live splits need. Absent when the app sends no splits.
 * @property-read list<\Flint\Model\PartnerAppPermissionManifestEntry> $permission_manifest Permissions the app can request from merchants. Each lists the Flint scopes it grants.
 * @property-read \Flint\Model\PartnerAppPlatform $platform The app's platform onboarding: status, outstanding requirements, platform capabilities, terms acceptance, and once Flint approves or limits it, the platform's limits and reserve.
 * @property-read \Flint\Model\PlatformFeeCap|null $platform_fee_cap The most a platform fee can take from one payment the app creates with a partner app token. Merchants see it on the consent screen and approve it for each mode they install. Absent when the app charges no platform fees.
 * @property-read \Flint\Model\PartnerAppPlatformProfile|null $platform_profile What the app told Flint for its platform review. Absent until set. support_email, website_url and support_phone are shown to merchants on the consent screen and install resource.
 * @property-read string|null $previous_secret_expires_at RFC3339 timestamp.
 * @property-read list<string> $redirect_uris Redirect URIs the app can use after authorization. Each is an absolute HTTPS URL, or HTTP on localhost or a loopback address, with no fragment.
 * @property-read 'active'|'archived'|string $status Where the app is in its lifecycle. Only an active app can be installed or used.
 * @property-read list<'accept_platform_terms'|string> $supported_actions Lifecycle actions Flint accepts now: accept_platform_terms while the current platform terms version isn't accepted, `[]` otherwise and for a deleted app. rotate-secret is an operation, not a lifecycle action, so it is never listed.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Starts at 1 and increases by 1 each time the app is updated, its client secret is rotated, its platform terms are accepted, Flint decides on its platform review or changes its platform terms, or it is deleted. Usage in platform.limits.usage and the owning merchant's own onboarding don't change it. Send it as expected_version to apply an update only to the version you read.
 */
class PartnerApp extends \Flint\FlintObject
{
    protected const FIELDS = ['allowed_scopes', 'api_version', 'api_version_changed_at', 'api_version_previous', 'api_version_rollback_expires_at', 'client_id', 'client_secret_enabled', 'client_secret_last_used_at', 'created_at', 'default_requested_permissions', 'merchant_action_routing', 'merchant_action_url', 'name', 'partner_app_id', 'payment_splits', 'permission_manifest', 'platform', 'platform_fee_cap', 'platform_profile', 'previous_secret_expires_at', 'redirect_uris', 'status', 'supported_actions', 'updated_at', 'version'];
    protected const TYPES = [
        'merchant_action_routing' => \Flint\Model\PartnerAppMerchantActionRouting::class,
        'payment_splits' => \Flint\Model\PartnerAppPaymentSplits::class,
        'permission_manifest' => [\Flint\Model\PartnerAppPermissionManifestEntry::class],
        'platform' => \Flint\Model\PartnerAppPlatform::class,
        'platform_fee_cap' => \Flint\Model\PlatformFeeCap::class,
        'platform_profile' => \Flint\Model\PartnerAppPlatformProfile::class,
    ] + parent::TYPES;
}

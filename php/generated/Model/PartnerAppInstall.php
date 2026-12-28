<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read list<\Flint\Model\PartnerEnvironmentGrant>|null $environment_grants The install's environment grants, at most one for each mode, live and test, that the merchant approved. Omitted when the install has none.
 * @property-read string|null $installed_by_user_id ID of the user who approved the install, or the signup owner. Only the installing merchant can see this field, and only when a user is recorded. Omitted in webhook deliveries.
 * @property-read string $merchant_id ID of the merchant this resource belongs to.
 * @property-read string|null $merchant_signup_id The merchant signup that created the merchant and this install, when one did. The installing merchant reads it too. A merchant has at most one such install. It stays after a revoke, as history, but Flint's emails lead to the app only until the install's first revoke.
 * @property-read string $partner_app_id ID of the partner app the merchant installed.
 * @property-read string $partner_app_install_id Unique identifier for this partner app install, prefixed `pinst_`.
 * @property-read string $partner_app_name The app’s current name.
 * @property-read \Flint\Model\PartnerAppPlatformContact|null $platform_contact The platform's current support contact, read live from platform_profile. Absent when the app has no platform profile, and in webhook event payloads.
 * @property-read string|null $revoked_at RFC3339 timestamp.
 * @property-read 'merchant'|'partner_app'|string|null $revoked_by Who ended the install. Omitted while the install isn't revoked, and cleared when the merchant authorizes the app again.
 * @property-read string|null $revoked_by_user_id ID of the user who revoked the install. Only the installing merchant can see this field, and only when revoked_by is merchant. Omitted in webhook deliveries.
 * @property-read 'pending_exchange'|'active'|'revoked'|string $status Where the install is in its lifecycle.
 * @property-read list<'revoke'|string> $supported_actions Lifecycle actions Flint accepts now. Revoke is accepted for pending and active installations and returns the current installation when it is already revoked.
 * @property-read string $updated_at RFC3339 timestamp.
 */
class PartnerAppInstall extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'environment_grants', 'installed_by_user_id', 'merchant_id', 'merchant_signup_id', 'partner_app_id', 'partner_app_install_id', 'partner_app_name', 'platform_contact', 'revoked_at', 'revoked_by', 'revoked_by_user_id', 'status', 'supported_actions', 'updated_at'];
    protected const TYPES = [
        'environment_grants' => [\Flint\Model\PartnerEnvironmentGrant::class],
        'platform_contact' => \Flint\Model\PartnerAppPlatformContact::class,
    ] + parent::TYPES;
}

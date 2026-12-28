<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $client_id The app's client ID, as sent in the authorization request.
 * @property-read 'test'|'live'|string $mode Whether the install is for test or live mode.
 * @property-read string $name The app's current name.
 * @property-read string $partner_app_id ID of the partner app asking for access.
 * @property-read int $partner_app_version The app’s version. It changes whenever the app is edited.
 * @property-read \Flint\Model\PartnerAppPaymentSplits|null $payment_splits The app's payment_splits declaration, which the consent screen shows with its seller terms. Every authorization of an app that declares it asks the merchant to approve receiving split funds from the app, and approving this version of the app approves them for this mode. Absent when the app sends no splits.
 * @property-read \Flint\Model\PartnerAppPlatformContact|null $platform_contact The platform's current support contact, read live from platform_profile. Absent when the app has no platform profile, and in webhook event payloads.
 * @property-read \Flint\Model\PlatformFeeCap|null $platform_fee_cap The app's platform fee cap, which the consent screen shows. Approving this version of the app approves the cap for this mode. Absent when the app charges no platform fees.
 * @property-read string $redirect_uri The registered redirect URI Flint sends the merchant back to after they approve or deny.
 * @property-read list<string> $requested_permission_ids IDs of the requested permissions, sorted. They are the permissions named in scope, or the app's default requested permissions when scope is omitted, plus every required permission.
 * @property-read list<\Flint\Model\PartnerAuthorizePreviewPermission> $requested_permissions The requested permissions with the title, description, and scopes the consent screen shows, in the same order as requested_permission_ids.
 */
class PartnerAuthorizePreview extends \Flint\FlintObject
{
    protected const FIELDS = ['client_id', 'mode', 'name', 'partner_app_id', 'partner_app_version', 'payment_splits', 'platform_contact', 'platform_fee_cap', 'redirect_uri', 'requested_permission_ids', 'requested_permissions'];
    protected const TYPES = [
        'payment_splits' => \Flint\Model\PartnerAppPaymentSplits::class,
        'platform_contact' => \Flint\Model\PartnerAppPlatformContact::class,
        'platform_fee_cap' => \Flint\Model\PlatformFeeCap::class,
        'requested_permissions' => [\Flint\Model\PartnerAuthorizePreviewPermission::class],
    ] + parent::TYPES;
}

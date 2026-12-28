<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string $environment_grant_id Unique identifier for this environment grant, prefixed `egrt_`.
 * @property-read list<\Flint\Model\PartnerAppPermissionManifestEntry> $granted_permissions The app’s permissions this grant holds, from the app’s current manifest. Their permission IDs are the code exchange's scope.
 * @property-read list<string> $granted_scopes The Flint API scopes the grant allows: the union of the required scopes of its granted permissions. Narrowed at once when the app removes scopes from a permission.
 * @property-read \Flint\Model\PartnerAppMerchantReadiness|null $merchant_readiness The installed merchant’s payments and payouts readiness in this grant’s environment, summarized for the app’s owner: the `status` and `status_reason` that a partner app token in the grant’s mode reads from `readiness` on GET /v1/merchant for this merchant, without requirement names or next actions. Present when the app’s owner lists installs or gets one, on an active grant of an active install of an active app, when the grant holds `merchants.profile.read` or `merchants.profile.write` within the app’s `allowed_scopes` and the merchant and the grant’s environment are active. Absent on other grants, on the installing merchant’s own install reads, on revoke results, and in webhook events. To see which requirements are due, read the merchant with a partner app token in the grant’s mode.
 * @property-read 'test'|'live'|string $mode Environment used for this resource or request.
 * @property-read string $partner_app_install_id ID of the install this grant belongs to.
 * @property-read \Flint\Model\PartnerEnvironmentGrantPaymentSplits|null $payment_splits The merchant's approval to receive split funds from the app in this mode, present while it lasts. A merchant approves by authorizing an app that declares payment_splits. The approval ends when the app removes payment_splits, or when the merchant or you revoke this grant or the install; authorizing again approves again. A payment's splits to this seller need the approval in the payment's mode.
 * @property-read \Flint\Model\PlatformFeeCap|null $platform_fee_cap The platform fee cap the merchant approved for this mode: what the app's cap was when the merchant approved it, lowered at once whenever the app lowers its cap. Absent when the merchant approved none. A higher app cap applies only after the merchant authorizes again.
 * @property-read string|null $revoked_at RFC3339 timestamp.
 * @property-read string|null $revoked_by_user_id Flint omits this field to protect merchant identities.
 * @property-read string|null $sandbox_id ID of the sandbox this resource belongs to.
 * @property-read 'pending_exchange'|'active'|'revoked'|string $status Where the grant is in its lifecycle. Only an active grant gives the app access to its environment.
 * @property-read list<'revoke'|string> $supported_actions Lifecycle actions Flint accepts now. Revoke is accepted for pending and active grants and returns the current grant when it is already revoked.
 * @property-read string $updated_at RFC3339 timestamp.
 */
class PartnerEnvironmentGrant extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'environment_grant_id', 'granted_permissions', 'granted_scopes', 'merchant_readiness', 'mode', 'partner_app_install_id', 'payment_splits', 'platform_fee_cap', 'revoked_at', 'revoked_by_user_id', 'sandbox_id', 'status', 'supported_actions', 'updated_at'];
    protected const TYPES = [
        'granted_permissions' => [\Flint\Model\PartnerAppPermissionManifestEntry::class],
        'merchant_readiness' => \Flint\Model\PartnerAppMerchantReadiness::class,
        'payment_splits' => \Flint\Model\PartnerEnvironmentGrantPaymentSplits::class,
        'platform_fee_cap' => \Flint\Model\PlatformFeeCap::class,
    ] + parent::TYPES;
}

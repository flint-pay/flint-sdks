<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $business_name The new merchant's display name until onboarding sets its legal name. Absent when the request didn't send one: Flint then names the merchant from the owner's email.
 * @property-read string|null $canceled_at When the signup was canceled.
 * @property-read string|null $code_expires_at When the current code expires, present while the signup is `pending` and its code still works.
 * @property-read string|null $completed_at When the signup completed.
 * @property-read string $created_at When the signup was created.
 * @property-read string $expires_at When a `pending` signup expires: 24 hours after it was created. A signup Flint is completing never expires.
 * @property-read string|null $external_reference_id Your identifier for this business, as you sent it. Absent when you didn't send one.
 * @property-read string|null $merchant_id The merchant the signup created, present once it is `completed`.
 * @property-read string $merchant_signup_id Unique identifier for the merchant signup.
 * @property-read \Flint\Model\MerchantSignupTerms $merchant_terms Flint's merchant terms the owner must accept.
 * @property-read list<'test'|'live'|string> $modes The modes the signup installs the app in, one environment grant each, `test` first.
 * @property-read \Flint\Model\MerchantSignupOwner $owner The owner the code went to.
 * @property-read string $partner_app_id The partner app the signup installs on the new merchant.
 * @property-read string|null $partner_app_install_id The install the signup created, present once it is `completed`. Its `merchant_signup_id` names this signup.
 * @property-read \Flint\Model\PlatformFeeCap|null $platform_fee_cap The app's platform fee cap the code email showed, frozen at create. Absent when the app has none.
 * @property-read list<\Flint\Model\MerchantSignupPermission> $requested_permissions The permissions the code email asked the owner to approve, frozen at create: the requested ones, or the app's defaults, plus every required permission, in manifest order. At verify, each grant gets them narrowed to what the app's manifest still offers.
 * @property-read 'complete'|'not_started'|string $sandbox_initial_onboarding The onboarding state of the new merchant's default sandbox, which the test grant points at.
 * @property-read 'pending'|'completed'|'expired'|'canceled'|string $status Where the signup is. `completed`, `expired` and `canceled` are final. `expired` follows from `expires_at`, so it doesn't advance `version`.
 * @property-read list<'cancel'|'verify'|string> $supported_actions Lifecycle actions Flint accepts now: `verify` and `cancel` while `pending`, only `verify` while Flint is completing it after verify, `[]` otherwise. resend-code and rotate-authorization-codes are operations, not lifecycle actions, so they are never listed.
 * @property-read \Flint\Model\MerchantSignupTermsAcceptance|null $terms_acceptance The owner's acceptance, present once the signup is `completed`.
 * @property-read string|null $timezone Business time zone set on the new merchant. Absent when signup did not include one. Uses an IANA time zone name.
 * @property-read string $updated_at When the signup last changed.
 * @property-read int $version Persisted version of this resource's owned state. Expanded resources and external observations can change independently.
 */
class MerchantSignup extends \Flint\FlintObject
{
    protected const FIELDS = ['business_name', 'canceled_at', 'code_expires_at', 'completed_at', 'created_at', 'expires_at', 'external_reference_id', 'merchant_id', 'merchant_signup_id', 'merchant_terms', 'modes', 'owner', 'partner_app_id', 'partner_app_install_id', 'platform_fee_cap', 'requested_permissions', 'sandbox_initial_onboarding', 'status', 'supported_actions', 'terms_acceptance', 'timezone', 'updated_at', 'version'];
    protected const TYPES = [
        'merchant_terms' => \Flint\Model\MerchantSignupTerms::class,
        'owner' => \Flint\Model\MerchantSignupOwner::class,
        'platform_fee_cap' => \Flint\Model\PlatformFeeCap::class,
        'requested_permissions' => [\Flint\Model\MerchantSignupPermission::class],
        'terms_acceptance' => \Flint\Model\MerchantSignupTermsAcceptance::class,
    ] + parent::TYPES;
}

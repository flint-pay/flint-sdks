<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\PartnerAppPlatformCapability> $capabilities One entry per platform capability in the published order. payment_splits appears only when the app declares it.
 * @property-read \Flint\Model\PartnerAppPlatformCurrentTerms $current_terms The platform terms version Flint accepts now. Send its platform_terms_version to accept-platform-terms. The app has accepted it when terms_acceptance.platform_terms_version is the same.
 * @property-read \Flint\Model\PartnerAppPlatformLimits|null $limits The platform's live merchant and monthly volume limits, present once Flint has approved or limited the app. Limits are soft: crossing one never refuses or interrupts a payment or an onboarding step. Flint staff are alerted and may limit or pause the app.
 * @property-read list<'owner_merchant_onboarding'|'platform_profile'|'platform_terms'|string> $requirements What's outstanding before Flint can review the app, `[]` when nothing is. Flint moves the app to pending_review when the last one is met.
 * @property-read \Flint\Model\PartnerAppPlatformReserve|null $reserve The share of each platform fee Flint holds as a reserve and how long it holds it, present once Flint has approved or limited the app. A change applies to fees collected afterwards.
 * @property-read 'not_started'|'pending_review'|'approved'|'limited'|'rejected'|string $status Where the app is in platform onboarding. No value is final.
 * @property-read \Flint\Model\PartnerAppPlatformTermsAcceptance|null $terms_acceptance The latest acceptance of Flint's platform terms. `null` when the app hasn't accepted any version.
 */
class PartnerAppPlatform extends \Flint\FlintObject
{
    protected const FIELDS = ['capabilities', 'current_terms', 'limits', 'requirements', 'reserve', 'status', 'terms_acceptance'];
    protected const TYPES = [
        'capabilities' => [\Flint\Model\PartnerAppPlatformCapability::class],
        'current_terms' => \Flint\Model\PartnerAppPlatformCurrentTerms::class,
        'limits' => \Flint\Model\PartnerAppPlatformLimits::class,
        'reserve' => \Flint\Model\PartnerAppPlatformReserve::class,
        'terms_acceptance' => \Flint\Model\PartnerAppPlatformTermsAcceptance::class,
    ] + parent::TYPES;
}

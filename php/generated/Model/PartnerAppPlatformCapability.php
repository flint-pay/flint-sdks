<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'platform_fees'|'merchant_onboarding'|'create_merchants'|'payment_splits'|string $capability The platform capability.
 * @property-read 'requirements_due'|'pending_review'|'not_approved'|'rejected'|'paused'|string|null $inactive_reason Why the capability is inactive. Present only while status is inactive.
 * @property-read 'active'|'inactive'|string $status Whether the capability works in live mode.
 */
class PartnerAppPlatformCapability extends \Flint\FlintObject
{
    protected const FIELDS = ['capability', 'inactive_reason', 'status'];
}

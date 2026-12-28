<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'ready'|'pending'|'blocked'|'not_requested'|'not_available'|string $status Whether this area works now, with the same value as on the merchant's `readiness`.
 * @property-read 'provisioning'|'onboarding_not_started'|'requirements_due'|'requirements_past_due'|'pending_verification'|'account_rejected'|'disabled_by_platform_policy'|'billing_suspended'|'platform_review'|'processing_not_enabled'|'platform_funding_unavailable'|'tax_category_required'|'service_unavailable'|'payment_option_access_not_provisioned'|'payment_option_activation_pending'|'payment_option_not_in_plan'|'payment_option_not_available'|'payment_option_declined_by_processor'|'capability_not_active'|'payment_account_disconnected'|'managed_externally'|'business_website_required'|'other'|string|null $status_reason Why the status isn't `ready`. Absent when the status is `ready` or `not_requested`.
 */
class PartnerAppMerchantReadinessAxis extends \Flint\FlintObject
{
    protected const FIELDS = ['status', 'status_reason'];
}

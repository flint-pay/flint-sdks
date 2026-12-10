<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $status
 * @property-read string|null $status_reason
 * Presence-aware input; omitted fields throw when accessed. */
final class PartnerAppMerchantReadinessAxisPreviousAttributesInput extends Model {
    /** @param array{'status'?: string|null, 'status_reason'?: string|null, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PartnerAppMerchantReadinessAxisPreviousAttributesInput')); }
    /** Whether this area works now, with the same value as on the merchant's `readiness`. Value enum: "ready", "pending", "blocked", "not_requested", "not_available". anyOf[1] (Value): string. Whether this area works now, with the same value as on the merchant's `readiness`. Value enum: "ready", "pending", "blocked", "not_requested", "not_available". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When status is omitted; use hasStatus() or valueOrDefault().
     */
    public function getStatus(): mixed { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** Why the status isn't `ready`. Absent when the status is `ready` or `not_requested`. Value enum: "provisioning", "onboarding_not_started", "requirements_due", "requirements_past_due", "pending_verification", "account_rejected", "disabled_by_platform_policy", "billing_suspended", "platform_review", "processing_not_enabled", "platform_funding_unavailable", "tax_category_required", "service_unavailable", "payment_option_access_not_provisioned", "payment_option_activation_pending", "payment_option_not_in_plan", "payment_option_not_available", "payment_option_declined_by_processor", "capability_not_active", "payment_account_disconnected", "managed_externally", "business_website_required", "other". anyOf[1] (Value): string. Why the status isn't `ready`. Absent when the status is `ready` or `not_requested`. Value enum: "provisioning", "onboarding_not_started", "requirements_due", "requirements_past_due", "pending_verification", "account_rejected", "disabled_by_platform_policy", "billing_suspended", "platform_review", "processing_not_enabled", "platform_funding_unavailable", "tax_category_required", "service_unavailable", "payment_option_access_not_provisioned", "payment_option_activation_pending", "payment_option_not_in_plan", "payment_option_not_available", "payment_option_declined_by_processor", "capability_not_active", "payment_account_disconnected", "managed_externally", "business_website_required", "other". anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When status_reason is omitted; use hasStatusReason() or valueOrDefault().
     */
    public function getStatusReason(): mixed { return $this->get('status_reason'); }
    public function hasStatusReason(): bool { return $this->has('status_reason'); }
}

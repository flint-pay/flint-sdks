<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $blocked_since
 * @property-read string $capability
 * @property-read string $domain
 * @property-read list<ReadinessAction> $next_actions
 * @property-read ReadinessRequirements $requirements
 * @property-read string $status
 * @property-read ?string $status_reason
 * Presence-aware response; omitted optional fields return null. */
final class CapabilityReadiness extends Model {
    /** @param array{'blocked_since'?: string|null, 'capability': string, 'domain': string, 'next_actions': list<mixed>, 'requirements': mixed, 'status': string, 'status_reason'?: string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CapabilityReadiness')); }
    /** Start of the current continuous blocked period, as an RFC 3339 UTC timestamp. A change to the reason preserves the start. Flint may treat a brief unblock that it didn't publish as part of the same blocked period. Omitted when the status is not blocked or the start is unknown. Format: date-time.
     * @return string|null
     */
    public function getBlockedSince(): string|null { return $this->get('blocked_since'); }
    public function hasBlockedSince(): bool { return $this->has('blocked_since'); }
    /** Flint-owned capability name. Payment capabilities describe transaction acceptance readiness; money movement capabilities describe payout and balance movement readiness. Value enum: "accept_card_payments", "save_payment_methods", "accept_affirm_payments", "accept_ach_debit_payments", "receive_payouts", "create_standard_payouts", "manage_payout_destinations", "manage_payout_settings", "accept_apple_pay_payments".
     * @return string
     */
    public function getCapability(): string { return $this->get('capability'); }
    public function hasCapability(): bool { return $this->has('capability'); }
    /** Product domain this capability belongs to: payments for payment acceptance or money_movement for balances and payouts. Value enum: "money_movement", "payments".
     * @return string
     */
    public function getDomain(): string { return $this->get('domain'); }
    public function hasDomain(): bool { return $this->has('domain'); }
    /** Actions that can remediate or refresh this capability when Flint can suggest one. [] (Value): {@see ReadinessAction}. A step to advance readiness or complete a recommendation, with the party who takes it (`owner`) and any required fields.
     * @return list<ReadinessAction>
     */
    public function getNextActions(): array { return $this->get('next_actions'); }
    public function hasNextActions(): bool { return $this->has('next_actions'); }
    /** Merchant requirements that affect this capability. Account information requirements for a merchant, grouped as currently due, eventually due, past due, and pending verification.
     * @return ReadinessRequirements
     */
    public function getRequirements(): ReadinessRequirements { return $this->get('requirements'); }
    public function hasRequirements(): bool { return $this->has('requirements'); }
    /** Current readiness status for this capability. Value enum: "ready", "pending", "blocked", "not_requested", "not_available".
     * @return string
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** Why readiness has its current status. MERCHANT_NOT_READY uses onboarding_required for onboarding_not_started, requirements_due, requirements_past_due and pending_verification, and platform_review when Flint pauses payments, payouts, or both for its own review. `null` when no reason applies. Value enum: "provisioning", "onboarding_not_started", "requirements_due", "requirements_past_due", "pending_verification", "account_rejected", "disabled_by_platform_policy", "billing_suspended", "platform_review", "processing_not_enabled", "platform_funding_unavailable", "tax_category_required", "service_unavailable", "payment_option_access_not_provisioned", "payment_option_activation_pending", "payment_option_not_in_plan", "payment_option_not_available", "payment_option_declined_by_processor", "capability_not_active", "payment_account_disconnected", "managed_externally", "business_website_required", "other".
     * @return ?string
     */
    public function getStatusReason(): ?string { return $this->get('status_reason'); }
    public function hasStatusReason(): bool { return $this->has('status_reason'); }
}

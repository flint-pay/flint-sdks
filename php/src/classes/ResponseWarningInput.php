<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $capability
 * @property-read string $code
 * @property-read string|\DateTimeInterface $due_at
 * @property-read string $message
 * @property-read list<NextActionInput|array<array-key, mixed>|\stdClass> $next_actions
 * @property-read string|\DateTimeInterface $observed_at
 * @property-read string $param
 * @property-read string $previous_stage
 * @property-read string $promotion_code
 * @property-read string $reason
 * @property-read string|\DateTimeInterface $resets_at
 * @property-read string $resource_id
 * @property-read string $resource_type
 * @property-read string $severity
 * @property-read string $stage
 * @property-read MoneyValueInput|array<array-key, mixed>|\stdClass $would_have_applied_money
 * Presence-aware input; omitted fields throw when accessed. */
final class ResponseWarningInput extends Model {
    /** @param array{'capability'?: string, 'code': string, 'due_at'?: string|\DateTimeInterface, 'message': string, 'next_actions'?: list<NextActionInput|array<array-key, mixed>|\stdClass>, 'observed_at'?: string|\DateTimeInterface, 'param'?: string, 'previous_stage'?: string, 'promotion_code'?: string, 'reason'?: string, 'resets_at'?: string|\DateTimeInterface, 'resource_id'?: string, 'resource_type'?: string, 'severity': string, 'stage'?: string, 'would_have_applied_money'?: MoneyValueInput|array<array-key, mixed>|\stdClass, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ResponseWarningInput')); }
    /** Merchant capability for merchant_onboarding_deadline, merchant_capability_pending, or merchant_capability_inactive. Allowed for `merchant_onboarding_deadline`, `merchant_capability_pending`, `merchant_capability_inactive` warnings. Value enum: "accept_card_payments", "save_payment_methods", "accept_affirm_payments", "accept_ach_debit_payments", "receive_payouts", "create_standard_payouts", "manage_payout_destinations", "manage_payout_settings", "accept_apple_pay_payments".
     * @return string
     * @throws SdkError When capability is omitted; use hasCapability() or valueOrDefault().
     */
    public function getCapability(): string { return $this->get('capability'); }
    public function hasCapability(): bool { return $this->has('capability'); }
    /** Warning code. Clients must accept values added in future releases. Value enum: "custom_field_sensitive_prompt", "billing_interval_options_same_price", "merchant_onboarding_past_due", "merchant_onboarding_deadline", "merchant_capability_pending", "merchant_capability_inactive", "payout_settings_reconciling", "promotion_declined", "promotion_removed", "delivery_requote_required", "ach_transaction_purpose_unresolved", "automatic_tax_origin_unsupported", "risk_rule_limit_reached", "rule_evaluation_stage_changed", "external_paid_orders_over_allowance", "replacement_codes_unavailable".
     * @return string
     * @throws SdkError When code is omitted; use hasCode() or valueOrDefault().
     */
    public function getCode(): string { return $this->get('code'); }
    public function hasCode(): bool { return $this->has('code'); }
    /** Time by which the merchant must submit onboarding requirements, as an RFC 3339 UTC timestamp. Present only for merchant_onboarding_deadline or merchant_onboarding_past_due when a submission deadline is set. Allowed for `merchant_onboarding_past_due`, `merchant_onboarding_deadline` warnings. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When due_at is omitted; use hasDueAt() or valueOrDefault().
     */
    public function getDueAt(): string|\DateTimeInterface { return $this->get('due_at'); }
    public function hasDueAt(): bool { return $this->has('due_at'); }
    /** Description of the non-blocking condition.
     * @return string
     * @throws SdkError When message is omitted; use hasMessage() or valueOrDefault().
     */
    public function getMessage(): string { return $this->get('message'); }
    public function hasMessage(): bool { return $this->has('message'); }
    /** Suggested actions for addressing the warning. Allowed for `merchant_onboarding_past_due`, `merchant_onboarding_deadline`, `merchant_capability_pending`, `merchant_capability_inactive`, `payout_settings_reconciling`, `delivery_requote_required` warnings. [] (Value): {@see NextActionInput}. A follow-up action. When target_resource is present, send its resource_id in the target request field named {resource_type}_id.
     * @return list<NextActionInput|array<array-key, mixed>|\stdClass>
     * @throws SdkError When next_actions is omitted; use hasNextActions() or valueOrDefault().
     */
    public function getNextActions(): array { return $this->get('next_actions'); }
    public function hasNextActions(): bool { return $this->has('next_actions'); }
    /** Last synchronization time for merchant_onboarding_past_due, merchant_onboarding_deadline, merchant_capability_pending, or merchant_capability_inactive, when available. Allowed for `merchant_onboarding_past_due`, `merchant_onboarding_deadline`, `merchant_capability_pending`, `merchant_capability_inactive` warnings. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When observed_at is omitted; use hasObservedAt() or valueOrDefault().
     */
    public function getObservedAt(): string|\DateTimeInterface { return $this->get('observed_at'); }
    public function hasObservedAt(): bool { return $this->has('observed_at'); }
    /** Request field that triggered the warning, such as custom_fields[1].label. Allowed for `custom_field_sensitive_prompt` warnings.
     * @return string
     * @throws SdkError When param is omitted; use hasParam() or valueOrDefault().
     */
    public function getParam(): string { return $this->get('param'); }
    public function hasParam(): bool { return $this->has('param'); }
    /** Previous risk rule evaluation stage for rule_evaluation_stage_changed. Allowed for `rule_evaluation_stage_changed` warnings. Value enum: "pre_authorization", "post_authorization".
     * @return string
     * @throws SdkError When previous_stage is omitted; use hasPreviousStage() or valueOrDefault().
     */
    public function getPreviousStage(): string { return $this->get('previous_stage'); }
    public function hasPreviousStage(): bool { return $this->has('previous_stage'); }
    /** Promotion code that was accepted but did not apply, on a promotion_declined warning, or the code of a removed promotion discount, on a promotion_removed warning. Allowed for `promotion_declined`, `promotion_removed` warnings.
     * @return string
     * @throws SdkError When promotion_code is omitted; use hasPromotionCode() or valueOrDefault().
     */
    public function getPromotionCode(): string { return $this->get('promotion_code'); }
    public function hasPromotionCode(): bool { return $this->has('promotion_code'); }
    /** Stable Flint reason code. On a promotion_declined or promotion_removed warning this is the promotion decline reason (for example superseded_by_better_offer); an unrecognized value falls back to not_eligible. See the Promotions reference for the full list. Allowed for `promotion_declined`, `promotion_removed` warnings. Value enum: "already_applied", "automatic_disabled", "buy_item_missing", "code_invalid", "code_required", "codes_disabled", "currency_mismatch", "customer_limit_reached", "customer_mismatch", "customer_required", "exhausted", "expired", "inactive", "max_promotions_reached", "minimum_not_met", "no_discountable_balance", "not_combinable", "not_eligible", "not_yet_started", "recurrence_completed", "superseded", "superseded_by_better_offer", "superseded_by_higher_priority", "unknown_type".
     * @return string
     * @throws SdkError When reason is omitted; use hasReason() or valueOrDefault().
     */
    public function getReason(): string { return $this->get('reason'); }
    public function hasReason(): bool { return $this->has('reason'); }
    /** End of the original order reservation's usage period, at the start of a New York calendar month, as an RFC 3339 UTC timestamp. Replays preserve this original reset time. Allowed for `external_paid_orders_over_allowance` warnings. Format: date-time. Example: "2026-08-02T16:00:00Z".
     * @return string|\DateTimeInterface
     * @throws SdkError When resets_at is omitted; use hasResetsAt() or valueOrDefault().
     */
    public function getResetsAt(): string|\DateTimeInterface { return $this->get('resets_at'); }
    public function hasResetsAt(): bool { return $this->has('resets_at'); }
    /** Resource ID, paired with resource_type when the warning identifies a resource. Allowed for `custom_field_sensitive_prompt`, `billing_interval_options_same_price`, `merchant_onboarding_past_due`, `merchant_onboarding_deadline`, `merchant_capability_pending`, `merchant_capability_inactive`, `payout_settings_reconciling`, `promotion_declined`, `promotion_removed`, `delivery_requote_required`, `ach_transaction_purpose_unresolved`, `automatic_tax_origin_unsupported`, `risk_rule_limit_reached`, `rule_evaluation_stage_changed`, `external_paid_orders_over_allowance`, `replacement_codes_unavailable` warnings. Example: "ord_01KEZF7C0054GQKJ142A8X367A".
     * @return string
     * @throws SdkError When resource_id is omitted; use hasResourceId() or valueOrDefault().
     */
    public function getResourceId(): string { return $this->get('resource_id'); }
    public function hasResourceId(): bool { return $this->has('resource_id'); }
    /** Type of the resource identified by resource_id. Allowed for `custom_field_sensitive_prompt`, `billing_interval_options_same_price`, `merchant_onboarding_past_due`, `merchant_onboarding_deadline`, `merchant_capability_pending`, `merchant_capability_inactive`, `payout_settings_reconciling`, `promotion_declined`, `promotion_removed`, `delivery_requote_required`, `ach_transaction_purpose_unresolved`, `automatic_tax_origin_unsupported`, `risk_rule_limit_reached`, `rule_evaluation_stage_changed`, `external_paid_orders_over_allowance`, `replacement_codes_unavailable` warnings. Example: "order". Value enum: "api_key", "api_request_log", "balance", "balance_transaction", "bundle", "bundle_component", "category", "checkout_session", "checkout_session_customer_verification", "credit_note", "credit_note_allocation", "custom_domain", "customer", "customer_address", "customer_deletion_request", "customer_email_preferences", "customer_session", "customer_tax_exemption", "customer_verification", "delivery_choice_group", "delivery_location_set", "delivery_method", "delivery_profile", "delivery_quote", "delivery_rate", "delivery_rate_callback", "delivery_revocation", "delivery_selection", "delivery_zone", "demo_session", "device", "discount", "dispute", "email_change_request", "environment_grant", "file", "flint_wallet", "flint_wallet_card", "fraud_warning", "fulfillment", "fulfillment_event", "fulfillment_notification", "gift_card", "gift_card_funding_disposition", "gift_card_import_allowance", "gift_card_load", "gift_card_notification", "gift_card_redemption", "gift_card_transaction", "image", "import", "import_entry", "inventory_adjustment", "inventory_allocation_policy", "inventory_allocation_policy_revision", "inventory_count", "inventory_item", "inventory_level", "inventory_movement", "inventory_receipt", "inventory_reservation", "inventory_reservation_line", "inventory_transfer", "inventory_transfer_line", "invoice", "invoice_delivery_attempt", "invoice_late_fee", "invoice_line_item", "invoice_manual_payment", "invoice_payment_attempt", "invoice_payment_term", "license_key", "license_key_activation", "license_key_pool", "license_key_pool_key", "location", "loyalty_account", "loyalty_earning_rule", "loyalty_program", "loyalty_reward", "loyalty_transaction", "merchant", "merchant_billing_balance", "merchant_billing_entry", "merchant_billing_invoice", "merchant_signup", "modifier", "modifier_group", "modifier_set", "notification_contact", "order", "order_charge", "order_edit", "order_line_item", "order_line_item_modifier", "order_payment_attempt", "package", "package_item", "partner_app", "partner_app_credential", "partner_app_install", "payment_attempt", "payment_intent", "payment_link", "payment_link_custom_field", "payment_link_line_item", "payment_method", "payment_method_domain", "payment_review", "payment_split", "payout", "payout_destination", "payout_settings", "platform_fee", "platform_fee_balance_transaction", "platform_fee_payout", "price_list", "price_list_price", "product", "product_option", "product_option_value", "product_variant", "promotion", "promotion_code", "purchase_refund_allocation", "reader", "refund", "refund_allocation", "refund_line_item_adjustment", "remembered_buyer", "report", "report_download", "return", "return_activity", "return_disposition", "return_inspection", "return_inspection_line_item", "return_line_item", "return_policy", "return_policy_revision", "return_reason", "return_receipt", "return_receipt_line_item", "return_resolution", "risk_list", "risk_list_item", "risk_rule", "sandbox", "settings", "shipment", "shop", "shop_listing", "subscription", "subscription_delivery_migration", "subscription_line_item", "subscription_offer", "subscription_payment_retry", "subscription_plan", "subscription_plan_line_item", "tax_calculation_callback", "tax_connection", "tax_registration", "test_clock", "ticket", "user", "webhook_delivery", "webhook_endpoint", "webhook_event", "workload_identity".
     * @return string
     * @throws SdkError When resource_type is omitted; use hasResourceType() or valueOrDefault().
     */
    public function getResourceType(): string { return $this->get('resource_type'); }
    public function hasResourceType(): bool { return $this->has('resource_type'); }
    /** Warning severity. Value enum: "warning", "critical".
     * @return string
     * @throws SdkError When severity is omitted; use hasSeverity() or valueOrDefault().
     */
    public function getSeverity(): string { return $this->get('severity'); }
    public function hasSeverity(): bool { return $this->has('severity'); }
    /** New risk rule evaluation stage for rule_evaluation_stage_changed. Allowed for `rule_evaluation_stage_changed` warnings. Value enum: "pre_authorization", "post_authorization".
     * @return string
     * @throws SdkError When stage is omitted; use hasStage() or valueOrDefault().
     */
    public function getStage(): string { return $this->get('stage'); }
    public function hasStage(): bool { return $this->has('stage'); }
    /** Discount amount this promotion would have applied had it won, on a promotion_declined warning, or the amount a removed promotion discount applied before removal, on a promotion_removed warning. Allowed for `promotion_declined`, `promotion_removed` warnings. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return MoneyValueInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When would_have_applied_money is omitted; use hasWouldHaveAppliedMoney() or valueOrDefault().
     */
    public function getWouldHaveAppliedMoney(): mixed { return $this->get('would_have_applied_money'); }
    public function hasWouldHaveAppliedMoney(): bool { return $this->has('would_have_applied_money'); }
}

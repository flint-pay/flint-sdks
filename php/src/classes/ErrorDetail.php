<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?list<string> $accepted_auth_types
 * @property-read ?list<string> $allowed_key_modes
 * @property-read ?string $auth_type
 * @property-read ?array<array-key, SignedMoney> $available_by_source_type
 * @property-read ?int $available_points
 * @property-read ?int $available_quantity
 * @property-read ?int $blocking_resource_count
 * @property-read ?list<ErrorResourceReference> $blocking_resources
 * @property-read ?string $bundle_component_id
 * @property-read ?string $capability
 * @property-read ?int $captured_physical_version
 * @property-read ?string $closed_reason
 * @property-read string $code
 * @property-read ?string $conflict_type
 * @property-read ?list<string> $conflicting_fields
 * @property-read ?string $current_api_version
 * @property-read ?int $current_count
 * @property-read string|null $current_delivery_selection_id
 * @property-read ?string $current_disclosure_version
 * @property-read ?string $current_interval
 * @property-read ?MoneyValue $current_money
 * @property-read ?int $current_physical_version
 * @property-read ?list<string> $current_refund_ids
 * @property-read mixed $current_resource
 * @property-read ?string $current_selection_id
 * @property-read ?int $current_source_observation_sequence
 * @property-read ?string $current_status
 * @property-read ?int $current_version
 * @property-read ?string $delivery_method_id
 * @property-read ?string $demand_key
 * @property-read ?string $eligibility_reason
 * @property-read ?MoneyValue $expected_attempt_outstanding_money
 * @property-read ?string $failure_category
 * @property-read ?string $failure_code
 * @property-read ?string $inactive_message
 * @property-read ?string $inventory_count_line_id
 * @property-read ?string $inventory_item_id
 * @property-read ?string $inventory_reservation_line_id
 * @property-read ?string $latest_status_occurred_at
 * @property-read ?int $limit
 * @property-read ?string $location_id
 * @property-read ?string $location_outcome
 * @property-read ?string $maximum_frozen_at
 * @property-read ?MoneyValue $maximum_money
 * @property-read string $message
 * @property-read ?MoneyValue $minimum_money
 * @property-read ?int $minimum_quantity
 * @property-read ?list<string> $missing_scopes
 * @property-read ?string $mode
 * @property-read ?string $order_id
 * @property-read ?string $order_line_item_id
 * @property-read ?string $param
 * @property-read ?string $payment_option
 * @property-read ?string $previous_key_expires_at
 * @property-read ?QuotaDetails $quota
 * @property-read ?string $reason
 * @property-read ?ErrorRemediation $remediation
 * @property-read ?int $requested_quantity
 * @property-read ?MoneyValue $required_money
 * @property-read ?int $required_points
 * @property-read ?list<string> $required_roles
 * @property-read ?MoneyValue $requoted_shipping_money
 * @property-read ?MoneyValue $requoted_tax_money
 * @property-read ?string $resets_at
 * @property-read ?string $resource_id
 * @property-read ?string $resource_type
 * @property-read ?list<GiftCardRestriction> $restrictions
 * @property-read ?string $role
 * @property-read ?string $sandbox_id
 * @property-read ?string $scope
 * @property-read ?ScopeRequirement $scope_requirement
 * @property-read ?list<SelectableErrorResource> $selectable_resources
 * @property-read ?MoneyValue $shipping_money
 * @property-read ?int $shortage_quantity
 * @property-read ?MoneyValue $submitted_money
 * @property-read ?int $submitted_source_observation_sequence
 * @property-read ?list<string> $suggestions
 * @property-read ?list<string> $supported_actions
 * @property-read ?list<string> $supported_api_versions
 * @property-read ?MoneyValue $tax_money
 * @property-read ?string $unavailable_reason
 * @property-read ?int $verification_max_age_seconds
 * @property-read ?string $verified_at
 * Presence-aware response; omitted optional fields return null. */
final class ErrorDetail extends Model {
    /** @param array{'accepted_auth_types'?: list<string>, 'allowed_key_modes'?: list<string>, 'auth_type'?: string, 'available_by_source_type'?: \stdClass, 'available_points'?: int, 'available_quantity'?: int, 'blocking_resource_count'?: int, 'blocking_resources'?: list<mixed>, 'bundle_component_id'?: string, 'capability'?: string, 'captured_physical_version'?: int, 'closed_reason'?: string, 'code': mixed, 'conflict_type'?: string, 'conflicting_fields'?: list<string>, 'current_api_version'?: string, 'current_count'?: int, 'current_delivery_selection_id'?: string|null, 'current_disclosure_version'?: string, 'current_interval'?: string, 'current_money'?: mixed, 'current_physical_version'?: int, 'current_refund_ids'?: list<string>, 'current_resource'?: mixed, 'current_selection_id'?: string, 'current_source_observation_sequence'?: int, 'current_status'?: string, 'current_version'?: int, 'delivery_method_id'?: string, 'demand_key'?: string, 'eligibility_reason'?: string, 'expected_attempt_outstanding_money'?: mixed, 'failure_category'?: string, 'failure_code'?: string, 'inactive_message'?: string, 'inventory_count_line_id'?: string, 'inventory_item_id'?: string, 'inventory_reservation_line_id'?: string, 'latest_status_occurred_at'?: string, 'limit'?: int, 'location_id'?: string, 'location_outcome'?: string, 'maximum_frozen_at'?: string, 'maximum_money'?: mixed, 'message': string, 'minimum_money'?: mixed, 'minimum_quantity'?: int, 'missing_scopes'?: list<string>, 'mode'?: string, 'order_id'?: string, 'order_line_item_id'?: string, 'param'?: string, 'payment_option'?: string, 'previous_key_expires_at'?: string, 'quota'?: mixed, 'reason'?: string, 'remediation'?: mixed, 'requested_quantity'?: int, 'required_money'?: mixed, 'required_points'?: int, 'required_roles'?: list<string>, 'requoted_shipping_money'?: mixed, 'requoted_tax_money'?: mixed, 'resets_at'?: string, 'resource_id'?: string, 'resource_type'?: string, 'restrictions'?: list<mixed>, 'role'?: string, 'sandbox_id'?: string, 'scope'?: string, 'scope_requirement'?: mixed, 'selectable_resources'?: list<mixed>, 'shipping_money'?: mixed, 'shortage_quantity'?: int, 'submitted_money'?: mixed, 'submitted_source_observation_sequence'?: int, 'suggestions'?: list<string>, 'supported_actions'?: list<string>, 'supported_api_versions'?: list<string>, 'tax_money'?: mixed, 'unavailable_reason'?: string, 'verification_max_age_seconds'?: int, 'verified_at'?: string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ErrorDetail')); }
    /** Credential types this endpoint accepts, on INVALID_CREDENTIAL with reason wrong_credential_type. The list excludes first-party dashboard sessions and secrets that cannot authenticate requests. [] enum: "api_key", "assistant_connection", "cli_login", "workload_identity", "partner_app", "onboarding_session", "checkout_session", "checkout_launch", "customer_session", "invoice_access", "assistant_refresh", "assistant_code", "cli_refresh", "customer_refresh", "cli_device_code", "checkout_stored_secret", "checkout_mount_secret", "checkout_mount_token", "checkout_mount_path", "payment_link_resolution". [] (Value): string.  Value enum: "api_key", "assistant_connection", "cli_login", "workload_identity", "partner_app", "onboarding_session", "checkout_session", "checkout_launch", "customer_session", "invoice_access", "assistant_refresh", "assistant_code", "cli_refresh", "customer_refresh", "cli_device_code", "checkout_stored_secret", "checkout_mount_secret", "checkout_mount_token", "checkout_mount_path", "payment_link_resolution".
     * @return ?list<string>
     */
    public function getAcceptedAuthTypes(): ?array { return $this->get('accepted_auth_types'); }
    public function hasAcceptedAuthTypes(): bool { return $this->has('accepted_auth_types'); }
    /** API key modes in which this scope may be granted. [] enum: "live", "test". [] (Value): string.  Value enum: "live", "test".
     * @return ?list<string>
     */
    public function getAllowedKeyModes(): ?array { return $this->get('allowed_key_modes'); }
    public function hasAllowedKeyModes(): bool { return $this->has('allowed_key_modes'); }
    /** Recognized credential type on INVALID_CREDENTIAL with reason unknown, expired, revoked, or wrong_credential_type. Omitted for malformed headers and first-party dashboard sessions. Value enum: "api_key", "assistant_connection", "cli_login", "workload_identity", "partner_app", "onboarding_session", "checkout_session", "checkout_launch", "customer_session", "invoice_access", "assistant_refresh", "assistant_code", "cli_refresh", "customer_refresh", "cli_device_code", "checkout_stored_secret", "checkout_mount_secret", "checkout_mount_token", "checkout_mount_path", "payment_link_resolution".
     * @return ?string
     */
    public function getAuthType(): ?string { return $this->get('auth_type'); }
    public function hasAuthType(): bool { return $this->has('auth_type'); }
    /** Signed available amounts grouped by balance source type on LIMIT_EXCEEDED when the requested amount exceeds the available balance. Keys are an open set; US accounts use card and bank_account. An empty object means no per-source amounts are reported. * (Value): {@see SignedMoney}. Signed monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?array<array-key, SignedMoney>
     */
    public function getAvailableBySourceType(): ?array { return $this->get('available_by_source_type'); }
    public function hasAvailableBySourceType(): bool { return $this->has('available_by_source_type'); }
    /** Points the loyalty account can spend in the failed check. Format: int64.
     * @return ?int
     */
    public function getAvailablePoints(): ?int { return $this->get('available_points'); }
    public function hasAvailablePoints(): bool { return $this->has('available_points'); }
    /** Whole-number quantity currently available for the requested operation; fractional quantities are not supported. On INVENTORY_INSUFFICIENT with reason backorder_limit_reached, this counts sellable stock and excludes backorder capacity. Format: int64.
     * @return ?int
     */
    public function getAvailableQuantity(): ?int { return $this->get('available_quantity'); }
    public function hasAvailableQuantity(): bool { return $this->has('available_quantity'); }
    /** Total number of blocking resources when a dependency refusal publishes a count. blocking_resources lists up to 25 of them. Invoice ownership conflicts use current_resource instead. Format: int64.
     * @return ?int
     */
    public function getBlockingResourceCount(): ?int { return $this->get('blocking_resource_count'); }
    public function hasBlockingResourceCount(): bool { return $this->has('blocking_resource_count'); }
    /** Resources that must transition or be corrected before the operation can succeed. Dependency conflicts list up to 25 resources, with blocking_resource_count as the total when present. OPERATION_IN_PROGRESS identifies work Flint is finishing, and PAYMENT_ATTEMPT_ACTIVE identifies the active attempt. Buyer credentials do not receive merchant-only blocking resources. On ACTION_NOT_ALLOWED with reason in_progress, a subscription payment retry is included when the buyer can read it. Manual payment conflicts identify their owning invoices. [] (Value): {@see ErrorResourceReference}. A reference to a public resource named in an error, with its type, ID, and current status when available.
     * @return ?list<ErrorResourceReference>
     */
    public function getBlockingResources(): ?array { return $this->get('blocking_resources'); }
    public function hasBlockingResources(): bool { return $this->has('blocking_resources'); }
    /** Bundle component whose inventory demand cannot be satisfied. Present on INVENTORY_INSUFFICIENT when the demand belongs to a bundle component.
     * @return ?string
     */
    public function getBundleComponentId(): ?string { return $this->get('bundle_component_id'); }
    public function hasBundleComponentId(): bool { return $this->has('bundle_component_id'); }
    /** Flint capability associated with this error. On merchant_role_insufficient, the capability the caller needs. Value enum: "accept_ach_debit_payments", "accept_affirm_payments", "accept_card_payments", "accounts.api_keys.manage", "accounts.billing.manage", "accounts.devices.manage", "accounts.locations.manage", "accounts.memberships.manage", "accounts.organizations.details.manage", "accounts.organizations.manage", "accounts.users.manage", "accounts.workload_identities.manage", "capabilities.read", "checkouts.checkout_sessions.manage", "checkouts.payment_links.manage", "commerce.bundles.manage", "commerce.credit_notes.manage", "commerce.credit_notes.read", "commerce.delivery.manage", "commerce.fulfillment.manage", "commerce.gift_card_import_allowances.approve", "commerce.gift_cards.manage", "commerce.inventory.locations.manage", "commerce.inventory.manage", "commerce.inventory.policies.manage", "commerce.invoices.manage", "commerce.invoices.read", "commerce.orders.manage", "commerce.products.manage", "commerce.promotions.manage", "commerce.refunds.manage", "commerce.refunds.tax_overrides.manage", "commerce.return_policies.manage", "commerce.return_reasons.manage", "commerce.returns.decisions.manage", "commerce.returns.manage", "commerce.returns.operations.manage", "commerce.returns.process", "commerce.returns.resolutions.manage", "commerce.subscription_plans.manage", "commerce.subscriptions.manage", "commerce.tickets.check_in", "create_merchants", "create_standard_payouts", "customers.manage", "developer.logs.read", "developer.partner_apps.manage", "developer.request_logs.read", "developer.request_logs.self.read", "developer.resource_timelines.read", "developer.sandboxes.manage", "manage_payout_destinations", "manage_payout_settings", "merchant_billing.read", "merchant_onboarding", "merchants.account_sessions.create", "merchants.administer", "merchants.onboarding.manage", "merchants.profile.manage", "money_movement.balance_transactions.read", "money_movement.balances.read", "money_movement.payout_settings.read", "money_movement.payout_settings.write", "money_movement.payouts.read", "money_movement.payouts.write", "payments.payment_intents.manage", "payments.payment_method_domains.manage", "payments.payment_methods.manage", "receive_payouts", "risk.controls.manage", "risk.read", "risk.reviews.resolve", "save_payment_methods", "settings.policies.manage", "settings.policies.read", "settings.write", "settings.write.restricted", "webhook_endpoints.read", "webhooks.manage".
     * @return ?string
     */
    public function getCapability(): ?string { return $this->get('capability'); }
    public function hasCapability(): bool { return $this->has('capability'); }
    /** Physical basis submitted with the observation, or saved on the count line when apply refuses it. Read the current level and physically recount this item before replacing the basis. Format: int64. minimum: 0.
     * @return ?int
     */
    public function getCapturedPhysicalVersion(): ?int { return $this->get('captured_physical_version'); }
    public function hasCapturedPhysicalVersion(): bool { return $this->has('captured_physical_version'); }
    /** How the inventory reservation ended on ACTION_NOT_ALLOWED with reason terminal_status. Value enum: "consumed", "released", "expired", "reallocated", "mixed", "adopted".
     * @return ?string
     */
    public function getClosedReason(): ?string { return $this->get('closed_reason'); }
    public function hasClosedReason(): bool { return $this->has('closed_reason'); }
    /** On INVALID_REQUEST, one of the detail codes; on every other error, repeats the top-level code. One of the four validation detail codes on INVALID_REQUEST. Other details repeat the top-level code. Value enum: "REQUIRED", "INVALID_VALUE", "UNKNOWN_FIELD", "NOT_ALLOWED", "ACTION_NOT_ALLOWED", "ALREADY_EXISTS", "API_VERSION_RETIRED", "AUTHENTICATION_REQUIRED", "CONCURRENT_MODIFICATION", "CUSTOMER_EMAIL_REQUIRED", "DELIVERY_REQUOTE_REQUIRED", "EXTERNAL_SERVICE_ERROR", "FORBIDDEN", "GIFT_CARD_CHALLENGE_REQUIRED", "IDEMPOTENCY_KEY_IN_PROGRESS", "IDEMPOTENCY_KEY_REUSED", "IDEMPOTENCY_OUTCOME_UNCONFIRMED", "IDEMPOTENCY_RECOVERY_REQUIRED", "IDENTITY_VERIFICATION_REQUIRED", "INSUFFICIENT_SCOPE", "INTERNAL_ERROR", "INVALID_CREDENTIAL", "INVALID_REQUEST", "INVENTORY_INSUFFICIENT", "LIMIT_EXCEEDED", "LIMIT_REACHED", "MERCHANT_NOT_READY", "METHOD_NOT_ALLOWED", "OPERATION_IN_PROGRESS", "PAYMENT_ATTEMPT_ACTIVE", "PAYMENT_OPTION_UNAVAILABLE", "PAYMENT_PROCESSING_UNAVAILABLE", "PAYMENT_PROCESSOR_REJECTED", "PAYMENT_REVIEW_OPEN", "PROMOTION_DECLINED", "RATE_LIMIT_EXCEEDED", "REQUEST_BODY_TOO_LARGE", "REQUEST_CANCELED", "REQUEST_TIMEOUT", "RESOURCE_IN_USE", "RESOURCE_NOT_FOUND", "ROUTE_NOT_FOUND", "SERVICE_UNAVAILABLE", "UNSUPPORTED_CONTENT_TYPE", "VERSION_CONFLICT".
     * @return string
     */
    public function getCode(): string { return $this->get('code'); }
    public function hasCode(): bool { return $this->has('code'); }
    /** Which inventory count check failed for this line. Sent on VERSION_CONFLICT for physical observations or stale source observation sequences. Value enum: "physical_version", "source_observation_sequence".
     * @return ?string
     */
    public function getConflictType(): ?string { return $this->get('conflict_type'); }
    public function hasConflictType(): bool { return $this->has('conflict_type'); }
    /** The other request inputs in a conflict, as param-form paths; never the detail's own param. Sent on INVALID_REQUEST with detail NOT_ALLOWED when inputs can't be sent together: param is the input to remove, and conflicting_fields lists the inputs it conflicts with, such as the type or mode field whose value excludes it. Also sent with detail INVALID_VALUE when entries in one product create repeat an option name, identifier, or selected option combination. [] (Value): string.
     * @return ?list<string>
     */
    public function getConflictingFields(): ?array { return $this->get('conflicting_fields'); }
    public function hasConflictingFields(): bool { return $this->has('conflicting_fields'); }
    /** Current API version pin on VERSION_CONFLICT when expected_api_version is stale.
     * @return ?string
     */
    public function getCurrentApiVersion(): ?string { return $this->get('current_api_version'); }
    public function hasCurrentApiVersion(): bool { return $this->has('current_api_version'); }
    /** The current resource count. On LIMIT_REACHED with reason product_variants, the product's non-archived variant count. On INVENTORY_INSUFFICIENT with reason backorder_limit_reached, units already backordered for inventory_item_id across all locations. Format: int64.
     * @return ?int
     */
    public function getCurrentCount(): ?int { return $this->get('current_count'); }
    public function hasCurrentCount(): bool { return $this->has('current_count'); }
    /** Current effective delivery selection ID on VERSION_CONFLICT when expected_delivery_selection_id is stale. `null` when no delivery selection is current.
     * @return string|null
     */
    public function getCurrentDeliverySelectionId(): string|null { return $this->get('current_delivery_selection_id'); }
    public function hasCurrentDeliverySelectionId(): bool { return $this->has('current_delivery_selection_id'); }
    /** Current disclosure version. Show the seller the current disclosure from GET /v1/tax-connection and get their agreement before sending its version.
     * @return ?string
     */
    public function getCurrentDisclosureVersion(): ?string { return $this->get('current_disclosure_version'); }
    public function hasCurrentDisclosureVersion(): bool { return $this->has('current_disclosure_version'); }
    /** Current payout schedule interval on ACTION_NOT_ALLOWED with reason configuration_required. Change the payout schedule to manual before creating a standard payout. Value enum: "daily", "weekly", "monthly".
     * @return ?string
     */
    public function getCurrentInterval(): ?string { return $this->get('current_interval'); }
    public function hasCurrentInterval(): bool { return $this->has('current_interval'); }
    /** Current money amount counted toward the threshold, when the error is threshold-based. On VERSION_CONFLICT for expected_outstanding_money, the amount the payment would collect, including any gift card share. For a scheduled invoice, this can be one installment. On a refund line's expected_amount_money conflict, the amount now refundable for the requested quantity after tax and adjustments. On ACTION_NOT_ALLOWED with reason already_applied after a capture amount mismatch, the amount already captured. On an order total floor refusal, the resulting order total. Retained errors keep their captured values. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?MoneyValue
     */
    public function getCurrentMoney(): ?MoneyValue { return $this->get('current_money'); }
    public function hasCurrentMoney(): bool { return $this->has('current_money'); }
    /** Current physical version of the inventory level. This is a physical-value assertion, not the resource version in current_version. Format: int64. minimum: 0.
     * @return ?int
     */
    public function getCurrentPhysicalVersion(): ?int { return $this->get('current_physical_version'); }
    public function hasCurrentPhysicalVersion(): bool { return $this->has('current_physical_version'); }
    /** The order or standalone payment's current refund IDs on VERSION_CONFLICT for expected_refund_ids. An empty array means there are no refunds. [] (Value): string.
     * @return ?list<string>
     */
    public function getCurrentRefundIds(): ?array { return $this->get('current_refund_ids'); }
    public function hasCurrentRefundIds(): bool { return $this->has('current_refund_ids'); }
    /** The existing resource reference, custom domain, or delivery revocation on ALREADY_EXISTS. On VERSION_CONFLICT when replace_checkout_session_id is stale, the current checkout session reference. On ACTION_NOT_ALLOWED with reason in_progress when a checkout surface cannot change, the existing checkout session reference. Also the current fulfillment, shipment, or package when a conditional write conflicts with resource state. oneOf[1] (Value): object and {@see ErrorResourceReference}. A reference to a public resource named in an error, with its type, ID, and current status when available. oneOf[1].resource_id (Required): string. Public Flint ID of the referenced resource. oneOf[1].resource_type (Required): string. Stable public resource name for the referenced resource: a ResourceType value, or resource when the resource has no public type. oneOf[1].status (Optional): string. Current public status of the referenced resource when available. oneOf[2] (Value): object and {@see Fulfillment}. Work required to deliver an order's items. oneOf[2].active_hold (Optional): {@see FulfillmentHold}. Current hold details. Present exactly when status is on_hold. A hold on a fulfillment, with its reason, who placed it, and when it became active. oneOf[2].automatic_completion_at (Optional): string or null. Earliest time Flint can complete this shipment fulfillment automatically. Null when automatic completion does not apply. A timestamp in the past means the shipment is due for the next hourly run. Format: date-time. oneOf[2].charges (Optional): Array of {@see FulfillmentChargeLink}. Order charges associated with this fulfillment. oneOf[2].charges[] (Value): {@see FulfillmentChargeLink}. Links a fulfillment to an order charge by `order_charge_id`. oneOf[2].completed_at (Optional): string. When the fulfillment was completed. Mirrors the completion time for its type: delivered_at for shipment, local delivery, and digital fulfillments, picked_up_at for pickup, service_details.completed_at for service fulfillments, and the order's paid_at for handovers completed at payment. Omitted until a completion time is recorded. Format: date-time. oneOf[2].created_at (Required): string. When the fulfillment was created, in RFC3339 format. Format: date-time. oneOf[2].customer_id (Optional): string. Customer receiving this fulfillment, when one is set. oneOf[2].delivery_choice_group_id (Optional): string or null. Delivery choice group that created this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Always present with merchant credentials. oneOf[2].delivery_execution_leg_id (Optional): string or null. Execution leg of the selected delivery option that created this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Always present with merchant credentials. oneOf[2].delivery_method_id (Optional): string or null. Delivery method chosen for this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Also `null` when it was created before this field was added. Always present with merchant credentials. oneOf[2].delivery_selection_id (Optional): string or null. Delivery selection that created this fulfillment. `null` when the merchant created the fulfillment or checkout created it without a delivery quote. Always present with merchant credentials. oneOf[2].device_id (Optional): string. Device associated with the fulfillment, when one is recorded. oneOf[2].digital_details (Optional): {@see DigitalFulfillmentDetails}. Delivery URL and completion time for a digital fulfillment. Details of a digital fulfillment: when it was delivered (`delivered_at`) and its `delivery_url`. oneOf[2].dispatched_at (Optional): string. First time this fulfillment reached dispatched. Format: date-time. oneOf[2].external_reference_id (Optional): string. Caller-owned identifier for this resource in an external system. maxLength: 255. oneOf[2].fulfillment_id (Required): string. Stable identifier of the fulfillment. oneOf[2].idempotency_key (Required): string or null. The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource. Buyer sessions on routes shared with merchants get `null`. `/v1/me` responses do not include this field. oneOf[2].line_items (Required): Array of {@see FulfillmentLineItem}. Order lines and quantities allocated to this fulfillment. oneOf[2].line_items[] (Value): {@see FulfillmentLineItem}. An order line item and quantity included in a fulfillment, with the modifiers applied to it. oneOf[2].local_delivery_details (Optional): {@see DeliveryFulfillmentDetails}. Courier, delivery window, and handoff details for a local delivery fulfillment. Details of a local delivery fulfillment: courier, timing window, instructions, and tracking. Some fields are omitted for credentials that don't act for the verified customer. oneOf[2].location_id (Optional): string. Merchant location responsible for this fulfillment. oneOf[2].metadata (Optional): {@see MetadataMap}. Caller-owned key-value metadata associated with the fulfillment. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them. oneOf[2].order (Optional): {@see ExpandedOrderSummary} or null. Order summary returned when the order relationship is expanded. Present only when `expand` includes `order`; `null` when expanded and there is no related order. oneOf[2].order.anyOf[1] (Value): {@see ExpandedOrderSummary}. An order's summary fields, including status, payment and refund status, and pricing and settlement amounts, returned when the order is expanded. oneOf[2].order.anyOf[2] (Value): null. oneOf[2].order_id (Required): string. Order whose items this fulfillment delivers. oneOf[2].order_number (Optional): string. Human-readable number of the order this fulfillment belongs to. Omitted when the order has no number. oneOf[2].outcome (Optional): {@see FulfillmentOutcome}. Terminal outcome details. Present exactly when status is no_show. The terminal outcome recorded for a fulfillment, such as a no-show, with its reason, notes, and when it occurred. oneOf[2].packages (Optional): Array of {@see ExpandedPackageSummary}. Packages associated with this fulfillment. oneOf[2].packages[] (Value): {@see ExpandedPackageSummary}. A package's summary fields, including carrier, tracking, status, and supported actions, returned when the package is expanded. oneOf[2].packed_at (Optional): string. First time this fulfillment reached packed. Format: date-time. oneOf[2].picked_at (Optional): string. First time this fulfillment reached picked. Format: date-time. oneOf[2].pickup_details (Optional): {@see PickupFulfillmentDetails}. Pickup window, pickup mode, and handoff times for a pickup fulfillment. Pickup details. For a pickup that checkout creates, location_name, address, and instructions name the store the buyer chose and the delivery method's pickup instructions. The note the buyer left for the store is in recipient.instructions. oneOf[2].recipient (Optional): {@see FulfillmentRecipient}. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. The recipient of a fulfillment, with name, email, phone, address, and handling instructions. oneOf[2].scheduled_start_at (Required): string or null. Derived start of the service schedule or pickup, local delivery, or shipment window. Null when no schedule is booked, including digital fulfillments. Details remain the authoritative schedule inputs. Sorting by scheduled_start_at puts nulls first ascending and last descending. Sorting by due_at compares this same value with nulls last ascending and first descending. Ties use fulfillment_id in the same direction. Format: date-time. oneOf[2].service_details (Optional): {@see ServiceFulfillmentDetails}. Schedule and completion details for a service fulfillment. Details of a service fulfillment: the scheduled start and end, timezone, completion time, and notes. oneOf[2].shipment_details (Optional): {@see ShipmentFulfillmentDetails}. Shipping schedule and ship time for a shipment fulfillment. Present only on shipment fulfillments with at least one value. Details of a shipment fulfillment: the shipping window, timezone, and when the shipment was handed to the carrier. oneOf[2].shipments (Optional): Array of {@see ExpandedShipmentSummary}. Shipments associated with this fulfillment. oneOf[2].shipments[] (Value): {@see ExpandedShipmentSummary}. A shipment's summary fields, including direction, status, and package count, returned when the shipment is expanded. oneOf[2].status (Required): string. Current fulfillment lifecycle status. Read supported_actions for available transitions. - `pending`: Work has not started and has not been accepted. Approval may be required before work can begin. - `accepted`: The provider accepted the fulfillment; work has not started. - `on_hold`: Work is paused. Release the hold to restore active_hold.previous_status, or use a supported forward action. - `in_progress`: Work has started and is not yet ready or complete. - `ready`: The fulfillment is ready for pickup, handoff, or completion. - `completed`: All fulfillment work completed successfully. - `canceled`: The fulfillment was intentionally canceled and will not continue. - `failed`: The fulfillment could not be completed. Resolve the recorded reason before creating replacement work. - `scheduled`: The fulfillment is scheduled for its recorded service or pickup window. - `preparing`: Warehouse or provider preparation is underway. - `picked`: The assigned items have been picked. - `packed`: The assigned items have been packed. - `dispatched`: The fulfillment left its origin for delivery or handoff. - `no_show`: A service appointment was missed. Read outcome for the recorded reason. Value enum: "pending", "accepted", "on_hold", "in_progress", "ready", "completed", "canceled", "failed", "scheduled", "preparing", "picked", "packed", "dispatched", "no_show". oneOf[2].supported_actions (Optional): Array of string. Read-only lifecycle actions accepted now, based on the fulfillment, its order payment status, holds, and shipment progress. Empty when none are available. Values name the verb route with hyphens replaced by underscores. Always present with merchant credentials. [] enum: "accept", "cancel", "complete", "dispatch", "fail", "hold", "mark_no_show", "mark_packed", "mark_picked", "mark_preparing", "mark_ready", "release_hold", "schedule", "start". oneOf[2].supported_actions[] (Value): string.  Value enum: "accept", "cancel", "complete", "dispatch", "fail", "hold", "mark_no_show", "mark_packed", "mark_picked", "mark_preparing", "mark_ready", "release_hold", "schedule", "start". oneOf[2].terminal_at (Optional): string. When the fulfillment entered a terminal state: completed, canceled, failed, or no_show. This records the state transition; completed_at records completion evidence supplied for the fulfillment. Format: date-time. oneOf[2].type (Required): string. How the items are delivered: shipment, pickup, local delivery, digital delivery, or service. Value enum: "shipment", "pickup", "local_delivery", "digital", "service", "handover". oneOf[2].updated_at (Required): string. When the fulfillment was last updated, in RFC3339 format. Format: date-time. oneOf[2].version (Required): integer. Monotonic fulfillment version for expected_version checks. Format: uint64. minimum: 1. oneOf[3] (Value): object and {@see Shipment}. A shipment carrying fulfilled order items. oneOf[3].created_at (Required): string. Creation timestamp. Format: date-time. oneOf[3].delivered_at (Optional): string. When the shipment was delivered, in RFC3339 format. Format: date-time. oneOf[3].direction (Required): string. Whether the shipment sends items to the buyer or returns items to the merchant. Value enum: "outbound", "return". oneOf[3].external_reference_id (Optional): string. Caller-owned identifier for this resource in an external system. Requires external_system. External references are not unique. Use Idempotency-Key for retries. maxLength: 255. oneOf[3].external_system (Optional): string. Name of the external system that external_reference_id belongs to. External references are not unique. Use Idempotency-Key for retries. oneOf[3].fulfillment_id (Required): string. Fulfillment associated with this shipment. oneOf[3].handed_off_at (Optional): string. Carrier handoff timestamp for outbound and return shipments, using the recorded shipped_at when no separate handoff timestamp exists. For return shipments, this can satisfy an after_handoff execution gate for the declared return_line_items. Format: date-time. oneOf[3].metadata (Optional): {@see MetadataMap}. Caller-owned key-value metadata associated with the shipment. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them. oneOf[3].order (Optional): {@see ExpandedOrderSummary} or null. Order summary returned when the order relationship is expanded. Present only when `expand` includes `order`; `null` when expanded and there is no related order. oneOf[3].order.anyOf[1] (Value): {@see ExpandedOrderSummary}. An order's summary fields, including status, payment and refund status, and pricing and settlement amounts, returned when the order is expanded. oneOf[3].order.anyOf[2] (Value): null. oneOf[3].order_id (Required): string. Order whose items are transported by the shipment. oneOf[3].package_count (Required): integer. Total number of packages attached to the shipment, including voided packages. Format: int32. minimum: 0. oneOf[3].packages (Optional): Array of {@see ExpandedPackageSummary}. Summaries of the shipment's packages in creation order, returned when the packages relationship is expanded or when the shipment is created with packages. oneOf[3].packages[] (Value): {@see ExpandedPackageSummary}. A package's summary fields, including carrier, tracking, status, and supported actions, returned when the package is expanded. oneOf[3].return_id (Optional): string. Return associated with this shipment, when its direction is return. oneOf[3].return_line_items (Optional): Array of {@see ReturnShipmentLineItemAllocation}. Return lines and quantities allocated to this return shipment. oneOf[3].return_line_items[] (Value): {@see ReturnShipmentLineItemAllocation}. A return line and the quantity placed in a return shipment or package. oneOf[3].shipment_id (Required): string. Stable identifier of the shipment. oneOf[3].shipped_at (Optional): string. When the shipment was shipped, in RFC3339 format. Format: date-time. oneOf[3].status (Required): string. Read-only shipment state derived from the shipment's package states. An empty shipment remains a created draft. - `created`: The shipment leg exists but has not been packed or handed off. - `packed`: The shipment leg is packed and awaiting carrier handoff. - `shipped`: The shipment leg was handed to the carrier. - `in_transit`: The carrier is moving the shipment through its network. - `out_for_delivery`: The shipment is on its final delivery route. - `delivered`: The carrier reported successful delivery. - `delivery_attempted`: The carrier attempted delivery but did not complete it. Follow the carrier instructions before retrying delivery. - `exception`: A carrier exception is blocking normal progress. Resolve the carrier-reported issue. - `returned`: The shipment was returned toward or to its origin. - `voided`: The shipment was voided and will not continue through delivery. Value enum: "created", "packed", "shipped", "in_transit", "out_for_delivery", "delivered", "delivery_attempted", "exception", "returned", "voided". oneOf[3].supported_actions (Required): Array of string. Lifecycle actions Flint accepts now, independent of permissions. Contains void while the shipment and its fulfillment permit voiding. [] enum: "void". oneOf[3].supported_actions[] (Value): string.  Value enum: "void". oneOf[3].updated_at (Required): string. Last update timestamp. Format: date-time. oneOf[3].version (Required): integer. Monotonic shipment version for expected_version checks. Format: uint64. minimum: 1. oneOf[4] (Value): object and {@see Package}. A package within a shipment. oneOf[4].carrier (Optional): string. Carrier transporting the package. oneOf[4].created_at (Required): string. Creation timestamp. Format: date-time. oneOf[4].delivered_at (Optional): string. Package delivery timestamp. Format: date-time. oneOf[4].dimensions (Optional): {@see Dimensions}. Physical length, width, and height of the package. Package or item dimensions as `length`, `width`, and `height` in the given `unit`. oneOf[4].expected_delivery_at (Optional): string or null. When the carrier or merchant expects this package to arrive. Null when no estimate is set. Retained after delivery as history. This estimate is separate from the fulfillment's promised shipment window. Format: date-time. oneOf[4].external_reference_id (Optional): string. Caller-owned identifier for this resource in an external system. Requires external_system. External references are not unique. Use Idempotency-Key for retries. maxLength: 255. oneOf[4].external_system (Optional): string. Name of the external system that external_reference_id belongs to. External references are not unique. Use Idempotency-Key for retries. oneOf[4].fulfillment_id (Required): string. Fulfillment whose items are in the package. oneOf[4].label_url (Optional): string. HTTPS shipping-label URL supplied by your integration. Non-Flint URLs require external_system for provenance. Flint does not host the label file. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. oneOf[4].metadata (Optional): {@see MetadataMap}. Caller-owned key-value metadata associated with the package. Caller-owned key-value data stored on a resource. Keys starting with flint_ are reserved for Flint and are not returned. Writes follow the limits on MetadataInput and MetadataPatchInput; maps written before those limits may not satisfy them. oneOf[4].order (Optional): {@see ExpandedOrderSummary} or null. Order summary returned when the order relationship is expanded. Present only when `expand` includes `order`; `null` when expanded and there is no related order. oneOf[4].order.anyOf[1] (Value): {@see ExpandedOrderSummary}. An order's summary fields, including status, payment and refund status, and pricing and settlement amounts, returned when the order is expanded. oneOf[4].order.anyOf[2] (Value): null. oneOf[4].order_id (Required): string. Order whose items are in the package. oneOf[4].package_id (Required): string. Stable identifier of the package. oneOf[4].return_id (Optional): string. Return this package belongs to. Present only on packages of return shipments. oneOf[4].return_line_items (Optional): Array of {@see ReturnShipmentLineItemAllocation}. Return line quantities allocated to this parcel. Present only on packages of return shipments. oneOf[4].return_line_items[] (Value): {@see ReturnShipmentLineItemAllocation}. A return line and the quantity placed in a return shipment or package. oneOf[4].service_code (Optional): string. Carrier service used for the package. oneOf[4].shipment_id (Required): string. Shipment carrying this package. oneOf[4].shipped_at (Optional): string. Package handoff timestamp. Format: date-time. oneOf[4].status (Required): string. Current package lifecycle state. Package states are the source used to derive shipment status. - `created`: The package record exists but has not been packed or handed off. - `packed`: The package is packed and awaiting carrier handoff. - `shipped`: The package was handed to the carrier. - `in_transit`: The carrier is moving the package through its network. - `out_for_delivery`: The package is on its final delivery route. - `delivered`: The carrier reported successful delivery. - `delivery_attempted`: The carrier attempted delivery but did not complete it. Follow the carrier instructions before retrying delivery. - `exception`: A carrier exception is blocking normal progress. Resolve the carrier-reported issue. - `returned`: The package was returned toward or to its origin. - `voided`: The package was voided and will not continue through delivery. Value enum: "created", "packed", "shipped", "in_transit", "out_for_delivery", "delivered", "delivery_attempted", "exception", "returned", "voided". oneOf[4].status_reason (Optional): string. Additional explanation of the package's current status. oneOf[4].supported_actions (Required): Array of string. Lifecycle actions Flint accepts now. mark_in_transit can repeat while in transit to refresh expected_delivery_at. [] enum: "mark_delivered", "mark_delivery_attempted", "mark_exception", "mark_in_transit", "mark_out_for_delivery", "mark_packed", "mark_returned", "mark_shipped", "void". oneOf[4].supported_actions[] (Value): string.  Value enum: "mark_delivered", "mark_delivery_attempted", "mark_exception", "mark_in_transit", "mark_out_for_delivery", "mark_packed", "mark_returned", "mark_shipped", "void". oneOf[4].tracking_number (Optional): string. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. oneOf[4].tracking_url (Optional): string. Absolute HTTPS carrier tracking URL. Embedded URL credentials are rejected. Omitted for a checkout session credential that doesn't act for the customer the buyer verified. oneOf[4].updated_at (Required): string. Last update timestamp. Format: date-time. oneOf[4].version (Required): integer. Monotonic package version for expected_version checks. Format: uint64. minimum: 1. oneOf[4].weight (Optional): {@see Weight}. Physical weight of the package. A weight value in grams, kilograms, ounces, or pounds, used in delivery profile configuration. oneOf[5] (Value): object and {@see CustomDomain}. A merchant hostname for hosted checkout or customer account pages. oneOf[5].active_payment_attempt_count (Required): integer or null. Payment attempts in progress on this checkout hostname. `null` when `type` is `customer_account`. Format: int64. oneOf[5].created_at (Required): string. When this domain resource was created, in RFC3339 format. Format: date-time. oneOf[5].custom_domain_id (Required): string. Flint custom domain ID. oneOf[5].dns_records (Required): Array of {@see CustomDomainDNSRecord}. DNS records to add for setup or verification. For an archived hostname, records that can be deleted. oneOf[5].dns_records[] (Value): {@see CustomDomainDNSRecord}. A DNS record for configuring or verifying a custom hostname. oneOf[5].hostname (Required): string. Configured hostname, normalized to lowercase without a trailing dot. oneOf[5].last_checked_at (Required): string or null. When the domain was last checked, in RFC3339 format; `null` when no check time is available. Format: date-time. oneOf[5].payment_method_domain_id (Required): string or null. Payment method domain associated with this hostname. `null` when none is reported. oneOf[5].redirect_expires_at (Required): string or null. End of the redirect window for an archived hostname. After archive, dns_records lists records you can delete. `null` when the hostname isn't archived. Format: date-time. oneOf[5].status (Required): string. Current setup and availability state of the hostname. Archived domains retain their resource identity. Value enum: "provisioning", "active", "attention_required", "inactive", "archived". oneOf[5].status_reason (Required): string or null. Machine-readable detail for the current status. An active checkout hostname reports payment_methods_pending when its wallets are unavailable. Null when the hostname is archived or has no status detail. Value enum: "dns_record_missing", "dns_record_mismatch", "ownership_record_missing", "ownership_record_mismatch", "caa_record_blocks_certificate", "proxied_by_another_provider", "certificate_pending", "payment_methods_pending", "custom_domains_inactive", "other", null. oneOf[5].type (Required): string. Whether the hostname serves checkout pages or the customer account Flint hosts. Value enum: "checkout", "customer_account". oneOf[5].updated_at (Required): string. When this domain resource was last updated, in RFC3339 format. Format: date-time. oneOf[6] (Value): object and {@see DeliveryRevocation}. A permanent fence on an exact delivery method revision, rate callback revision, callback signing key, or Location geography version. Quotes that depend on it are revoked, and selections that depend on it stop being current. oneOf[6].created_at (Required): string. When Flint created this permanent fence, as an RFC 3339 timestamp in UTC. Format: date-time. oneOf[6].delivery_revocation_id (Required): string. Unique ID of this permanent delivery revocation. oneOf[6].estimated_impact (Required): {@see DeliveryRevocationImpact}. Counts of active quotes and provisional selections that depended on the target when the fence was created. Later reads keep these recorded counts. Counts of active delivery quotes and current delivery selections affected by a delivery revocation. oneOf[6].merchant_note (Optional): string. Optional incident context recorded when this revocation was created. oneOf[6].reason (Required): string. Why the dependency was permanently fenced. Value enum: "unsafe_configuration", "location_unavailable", "credential_compromise", "legal_requirement", "other". oneOf[6].target (Required): {@see DeliveryRevocationTarget}. The parent and exact revision, HMAC signing key, or recorded geography version permanently fenced by this revocation. The parent and exact child identity permanently fenced by this revocation.
     * @return mixed
     */
    public function getCurrentResource(): mixed { return $this->get('current_resource'); }
    public function hasCurrentResource(): bool { return $this->has('current_resource'); }
    /** Current effective delivery selection ID returned with a selection concurrency conflict.
     * @return ?string
     */
    public function getCurrentSelectionId(): ?string { return $this->get('current_selection_id'); }
    public function hasCurrentSelectionId(): bool { return $this->has('current_selection_id'); }
    /** Latest accepted absolute source sequence for this item and Location. Format: uint64. minimum: 0.
     * @return ?int
     */
    public function getCurrentSourceObservationSequence(): ?int { return $this->get('current_source_observation_sequence'); }
    public function hasCurrentSourceObservationSequence(): bool { return $this->has('current_source_observation_sequence'); }
    /** Current lifecycle status of the resource when the requested mutation is not allowed.
     * @return ?string
     */
    public function getCurrentStatus(): ?string { return $this->get('current_status'); }
    public function hasCurrentStatus(): bool { return $this->has('current_status'); }
    /** On VERSION_CONFLICT, the resource's current version; send it as expected_version after rereading. Format: uint64. minimum: 0.
     * @return ?int
     */
    public function getCurrentVersion(): ?int { return $this->get('current_version'); }
    public function hasCurrentVersion(): bool { return $this->has('current_version'); }
    /** Delivery method this failure concerns on ACTION_NOT_ALLOWED with reason method_unavailable, destination_not_served, or configuration_required.
     * @return ?string
     */
    public function getDeliveryMethodId(): ?string { return $this->get('delivery_method_id'); }
    public function hasDeliveryMethodId(): bool { return $this->has('delivery_method_id'); }
    /** Key of the inventory demand this failure concerns. Sent on INVENTORY_INSUFFICIENT, and on INVENTORY_INSUFFICIENT with reason location_ineligible when one demand cannot use the Location.
     * @return ?string
     */
    public function getDemandKey(): ?string { return $this->get('demand_key'); }
    public function hasDemandKey(): bool { return $this->has('demand_key'); }
    /** On INVENTORY_INSUFFICIENT with reason location_ineligible, why the Location in location_id cannot supply the demand. Value enum: "location_not_active", "inventory_allocation_inactive", "forced_location_mismatch", "fulfillment_incompatible", "split_prohibited", "insufficient_quantity".
     * @return ?string
     */
    public function getEligibilityReason(): ?string { return $this->get('eligibility_reason'); }
    public function hasEligibilityReason(): bool { return $this->has('eligibility_reason'); }
    /** On VERSION_CONFLICT when you resume a payment attempt, the outstanding balance the attempt started with. expected_outstanding_money must match it. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?MoneyValue
     */
    public function getExpectedAttemptOutstandingMoney(): ?MoneyValue { return $this->get('expected_attempt_outstanding_money'); }
    public function hasExpectedAttemptOutstandingMoney(): bool { return $this->has('expected_attempt_outstanding_money'); }
    /** Delivery pricing failure category on ACTION_NOT_ALLOWED with reason method_unavailable, destination_not_served, or configuration_required, when the rate cannot be calculated, and the merchant callback failure category on EXTERNAL_SERVICE_ERROR with reason rate_callback_failed or tax_callback_failed. Value enum: "dependency_failure", "timeout", "malformed_response", "callback_transport_failure", "callback_circuit_open", "callback_result_invalid", "callback_unavailable", "pricing_failure", "schedule_failure", "option_lifetime_too_short", "geography_failure", "routing_failure", "invalid_configuration", "invalid_buyer_input", "address_verification_failed", "address_could_not_be_verified".
     * @return ?string
     */
    public function getFailureCategory(): ?string { return $this->get('failure_category'); }
    public function hasFailureCategory(): bool { return $this->has('failure_category'); }
    /** Decline reason for a failed payment, from the same vocabulary as the payment's last_payment_error.code. Unrecognized provider reasons are payment_failed. Value enum: "card_declined", "card_declined_do_not_retry", "card_details_outdated", "insufficient_funds", "bank_account_closed", "bank_account_not_found", "bank_debit_not_authorized", "bank_account_restricted", "bank_debit_limit_exceeded", "authentication_required", "payment_blocked", "expired_card", "incorrect_cvc", "lost_card", "stolen_card", "do_not_honor", "fraudulent", "processing_error", "payment_method_unavailable", "payment_method_declined", "payment_not_completed", "payment_action_expired", "payment_method_temporarily_unavailable", "incorrect_pin", "pin_try_exceeded", "pin_required", "confirmation_token_account_mismatch", "confirmation_token_options_mismatch", "merchant_not_accepting_payments", "payment_failed".
     * @return ?string
     */
    public function getFailureCode(): ?string { return $this->get('failure_code'); }
    public function hasFailureCode(): bool { return $this->has('failure_code'); }
    /** Merchant-provided buyer-facing text on ACTION_NOT_ALLOWED with reason unsupported_state, not_offered, or terminal_status. Present only when the merchant set an inactive message.
     * @return ?string
     */
    public function getInactiveMessage(): ?string { return $this->get('inactive_message'); }
    public function hasInactiveMessage(): bool { return $this->has('inactive_message'); }
    /** Inventory count line this conflict concerns. Sent on VERSION_CONFLICT for physical observations or stale source observation sequences.
     * @return ?string
     */
    public function getInventoryCountLineId(): ?string { return $this->get('inventory_count_line_id'); }
    public function hasInventoryCountLineId(): bool { return $this->has('inventory_count_line_id'); }
    /** Inventory item this failure concerns. Omitted for buyer credentials. Sent on INVENTORY_INSUFFICIENT and on VERSION_CONFLICT for physical observations or stale source observation sequences.
     * @return ?string
     */
    public function getInventoryItemId(): ?string { return $this->get('inventory_item_id'); }
    public function hasInventoryItemId(): bool { return $this->has('inventory_item_id'); }
    /** Inventory reservation line this failure concerns. Sent when a reservation line cannot satisfy an inventory operation.
     * @return ?string
     */
    public function getInventoryReservationLineId(): ?string { return $this->get('inventory_reservation_line_id'); }
    public function hasInventoryReservationLineId(): bool { return $this->has('inventory_reservation_line_id'); }
    /** Latest recorded package status time. On ACTION_NOT_ALLOWED with reason out_of_order, a reroute to in_transit must have occurred_at at or after this instant. Format: date-time.
     * @return ?string
     */
    public function getLatestStatusOccurredAt(): ?string { return $this->get('latest_status_occurred_at'); }
    public function hasLatestStatusOccurredAt(): bool { return $this->has('latest_status_occurred_at'); }
    /** The limit that was reached. On INVENTORY_INSUFFICIENT with reason backorder_limit_reached, the item's backorder.limit_quantity. Remaining backorder capacity is max(0, limit - current_count). On LIMIT_REACHED with reason product_variants, the most non-archived variants a product can hold. On LIMIT_REACHED with reason license_key_activations, the most active devices a key can hold. On LIMIT_REACHED with reason enabled_risk_rules, the most active risk rules in the environment. On LIMIT_REACHED with reason partner_app_credentials, the most active credentials a partner app can hold. On LIMIT_REACHED with reason payment_intents_per_order, the most payment intents an order can have over its lifetime. On LIMIT_REACHED with reason payment_retries_per_period, the most payment retries a subscription allows in one billing period. On LIMIT_REACHED with reason test_clock_subscriptions, the most subscriptions that aren't canceled one test clock can hold. Format: int64.
     * @return ?int
     */
    public function getLimit(): ?int { return $this->get('limit'); }
    public function hasLimit(): bool { return $this->has('limit'); }
    /** Location this failure concerns on INVENTORY_INSUFFICIENT with reason location_ineligible, on VERSION_CONFLICT for physical observations or stale source observation sequences, or on SERVICE_UNAVAILABLE when pickup availability cannot be evaluated.
     * @return ?string
     */
    public function getLocationId(): ?string { return $this->get('location_id'); }
    public function hasLocationId(): bool { return $this->has('location_id'); }
    /** On INVENTORY_INSUFFICIENT with reason location_ineligible, the routing outcome for the Location in location_id: for the demand in demand_key when present, otherwise for every demand. Value enum: "ineligible".
     * @return ?string
     */
    public function getLocationOutcome(): ?string { return $this->get('location_outcome'); }
    public function hasLocationOutcome(): bool { return $this->has('location_outcome'); }
    /** RFC 3339 timestamp in UTC of the latest time this advance can reach. Sent on ACTION_NOT_ALLOWED with reason advance_limit_exceeded. Format: date-time.
     * @return ?string
     */
    public function getMaximumFrozenAt(): ?string { return $this->get('maximum_frozen_at'); }
    public function hasMaximumFrozenAt(): bool { return $this->has('maximum_frozen_at'); }
    /** Maximum money amount accepted by the failed validation, calculated from the current resource state. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?MoneyValue
     */
    public function getMaximumMoney(): ?MoneyValue { return $this->get('maximum_money'); }
    public function hasMaximumMoney(): bool { return $this->has('maximum_money'); }
    /** Human-readable explanation of this failure for your logs. The wording can change, so branch on code.
     * @return string
     */
    public function getMessage(): string { return $this->get('message'); }
    public function hasMessage(): bool { return $this->has('message'); }
    /** Smallest money amount the input at param may contain in the resource's current state. On an order total floor refusal without param, the minimum resulting order total, including any unpaid tip. On ACTION_NOT_ALLOWED with reason minimum_charge, the payment minimum for the prorated net charge. Retained errors keep their captured values. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?MoneyValue
     */
    public function getMinimumMoney(): ?MoneyValue { return $this->get('minimum_money'); }
    public function hasMinimumMoney(): bool { return $this->has('minimum_money'); }
    /** Minimum accepted whole-number quantity for the input at param, based on stored state; fractional quantities are not supported. Sent on LIMIT_EXCEEDED. Format: int64.
     * @return ?int
     */
    public function getMinimumQuantity(): ?int { return $this->get('minimum_quantity'); }
    public function hasMinimumQuantity(): bool { return $this->has('minimum_quantity'); }
    /** Unsatisfied entries from scope_requirement after write-implies-read evaluation. [] (Value): string.
     * @return ?list<string>
     */
    public function getMissingScopes(): ?array { return $this->get('missing_scopes'); }
    public function hasMissingScopes(): bool { return $this->has('missing_scopes'); }
    /** Environment mode the referenced connected app install must authorize. Value enum: "live", "test".
     * @return ?string
     */
    public function getMode(): ?string { return $this->get('mode'); }
    public function hasMode(): bool { return $this->has('mode'); }
    /** Order that owns the line item in order_line_item_id. Sent on INVENTORY_INSUFFICIENT for an order inventory demand.
     * @return ?string
     */
    public function getOrderId(): ?string { return $this->get('order_id'); }
    public function hasOrderId(): bool { return $this->has('order_id'); }
    /** Order line item whose inventory demand cannot be satisfied. Sent on INVENTORY_INSUFFICIENT.
     * @return ?string
     */
    public function getOrderLineItemId(): ?string { return $this->get('order_line_item_id'); }
    public function hasOrderLineItemId(): bool { return $this->has('order_line_item_id'); }
    /** Path of the input associated with this failure. Present on every INVALID_REQUEST detail. Uses a body path such as line_items[0].name or metadata.order_ref, a path or query parameter name, a published header name, or body for a whole-body failure.
     * @return ?string
     */
    public function getParam(): ?string { return $this->get('param'); }
    public function hasParam(): bool { return $this->has('param'); }
    /** Flint payment option associated with this error, when the error is about a specific requested or selected payment option. Value enum: "card", "apple_pay", "google_pay", "affirm", "ach_debit".
     * @return ?string
     */
    public function getPaymentOption(): ?string { return $this->get('payment_option'); }
    public function hasPaymentOption(): bool { return $this->has('payment_option'); }
    /** RFC 3339 timestamp when the previous signing key expires on ACTION_NOT_ALLOWED with reason in_progress. Retry after this time, or revoke the current key before rotating if it leaked. Format: date-time.
     * @return ?string
     */
    public function getPreviousKeyExpiresAt(): ?string { return $this->get('previous_key_expires_at'); }
    public function hasPreviousKeyExpiresAt(): bool { return $this->has('previous_key_expires_at'); }
    /** Structured resource quota state when the error is caused by quota exhaustion. Storage usage and limits for a resource, returned in the error details when an image quota is exhausted.
     * @return ?QuotaDetails
     */
    public function getQuota(): ?QuotaDetails { return $this->get('quota'); }
    public function hasQuota(): bool { return $this->has('quota'); }
    /** Stable Flint reason associated with this error. When code is ACTION_NOT_ALLOWED, one of: advance_limit_exceeded, already_applied, archived, attempt_superseded, authorization_expired, bank_return_not_contestable, cancellation_scheduled, choice_group_unavailable, configuration_required, confirmation_token_unusable, credit_exceeds_charge, credit_note_tax_reconciliation_required, customer_account_mode_conflict, customer_mismatch, customer_required, customer_verification_required, delivery_frozen, delivery_hold, delivery_requirement_changes, dependency_revoked, derived_from_packages, destination_not_served, disclosure_changed, dispute_payment_unavailable, end_after_reached, environment_not_granted, evidence_deadline_passed, existing_order_checkout, external_billing_schedule, field_locked, final_sale, first_period_unpaid, frozen_at_not_later, funded_by_exchange, gift_card_tender_ineligible, holds_refunded_units, image_ingestion_restart_required, import_type_not_removable, in_progress, inventory_wait, invoice_collection_unavailable, invoice_finalized, invoice_line_unpaid, jwt_signing_not_enabled, managed_by_owner, managed_externally, merchant_hosted_customer_accounts, merchant_managed_email, method_unavailable, minimum_charge, mixed_tax_treatment, no_balance_due, non_returnable_item, not_enrolled, not_itemized, not_offered, not_paused, nothing_to_remove, offer_subscription, on_hold, order_edit_pending, out_of_order, owner_identity_conflict, package_empty, paid_period_required, payload_expired, payment_attempts_exhausted, payment_collected, payment_disputed, payment_method_not_reusable, payment_method_required, payment_not_started, payment_required, payment_split_consent_required, payout_contents_need_review, payout_defaults_managed_externally, period_end_unavailable, plan_change_scheduled, platform_capability_inactive, platform_fee_consent_required, platform_onboarding_required, platform_pending_review, platform_rejected, prepaid_deliveries_remaining, previous_refund_failed, provider_action_unsupported, quantity_not_carried, quantity_unavailable, reader_offline, reader_type_not_supported, reader_unavailable, reconciliation_required, redemption_disabled, refund_created, refund_unavailable, refund_window_expired, restricted, return_checkout, return_owned, return_tax_mismatch, sales_not_started, sandbox_reset_failed, secret_not_issued, seller_not_ready, simulated_reader_required, status_not_reached, stock_at_risk, store_credit_unavailable, subscription_owned, subscription_terms_locked, tax_destination_committed, tax_destination_unsupported, terminal_status, test_event, trial_in_progress, unsupported_state, variant_not_targeted, verification_required. When code is ALREADY_EXISTS, one of: dashboard_sign_in_required, device_reader_already_exists, hardware_fingerprint_already_exists. When code is CONCURRENT_MODIFICATION, one of: credit_note_refund_retry_exhausted. When code is DELIVERY_REQUOTE_REQUIRED, one of: address_unpriced, calculation_expired, caller_rates_required, destination_changed, input_required, option_expired, quote_expired, quote_revoked, quote_stale, selection_changed, selection_expired, window_expired. When code is EXTERNAL_SERVICE_ERROR, one of: issuer_unavailable, outcome_unknown, rate_callback_failed, rate_unavailable, tax_callback_failed. When code is FORBIDDEN, one of: account_closed, checkout_launch_token_restricted, checkout_recovery_attempt_mismatch, checkout_recovery_restricted, checkout_session_order_mismatch, checkout_session_payment_required, context_mismatch, demo_session_route_not_allowed, direct_owner_required, environment_grant_required, environment_mismatch, expansion_not_permitted, full_access_required, linked_key_not_allowed, live_mode_required, merchant_access_required, merchant_credential_required, merchant_role_insufficient, not_checkout_session, not_permitted, organization_membership_required, organization_role_insufficient, owner_workflow_required, request_blocked, role_not_assignable, sandbox_not_accessible, sandbox_selection_forbidden, self_role_edit_forbidden, test_mode_required. When code is GIFT_CARD_CHALLENGE_REQUIRED, one of: page_origin_required, proof_rejected, proof_required. When code is IDEMPOTENCY_KEY_REUSED, one of: transport_mismatch. When code is INSUFFICIENT_SCOPE, one of: install_scope_not_granted, scope_not_granted, scope_not_held. When code is INTERNAL_ERROR, one of: repair_required. When code is INVALID_CREDENTIAL, one of: audience_mismatch, expired, malformed, mode_mismatch, revoked, session_ended, superseded, unknown, wrong_credential_type. When code is INVALID_REQUEST, one of: automatic_tax_category_unsupported, image_fetch_failed, image_format_unsupported, image_source_not_public, image_too_large, image_url_invalid, tax_destination_unsupported. When code is INVENTORY_INSUFFICIENT, one of: backorder_limit_reached, location_ineligible, location_limit. When code is LIMIT_EXCEEDED, one of: buyer_daily, card_balance, card_daily, credit_limit, insufficient_available_value, merchant_adjustments_daily, merchant_imports_daily, order_edit_balance_due, rejected_entries. When code is LIMIT_REACHED, one of: active_imports, active_readers, checkout_tax_calculations, consecutive_skips, customer_tax_exemptions, daily_demo_sessions, daily_gift_card_purchases, delivery_selection_replacements, enabled_risk_rules, external_paid_orders, image_storage, license_key_activations, loyalty_rewards, loyalty_rewards_per_order, merchant_signups, monthly_tax_calculations, notification_contact_confirmations, notification_contacts, owned_merchants, partner_app_credentials, partner_app_install_links, payment_intents_per_order, payment_link_completions, payment_retries_per_period, pending_reports, price_list_prices, product_variants, reader_declines_per_payment, receipt_recipients, sandbox_email_recipients, saved_card_codes, shops, test_clock_subscriptions, verification_attempts, verification_codes, webhook_event_streams, webhook_listener_signatures_daily, workload_identities. When code is MERCHANT_NOT_READY, one of: account_rejected, account_sessions_unavailable, account_setup_repair_required, account_setup_unavailable, billing_suspended, business_address_required, capability_blocked, capability_not_active, capability_not_requested, capability_pending, capability_unavailable, default_environment_required, disabled_by_merchant_settings, disabled_by_platform_policy, merchant_account_action_required, merchant_payments_disabled, onboarding_required, payment_account_context_invalid, payment_account_disconnected, payment_account_setup_incomplete, payment_option_access_not_provisioned, payment_option_activation_pending, payment_option_not_available, payment_option_not_in_plan, payment_splits_unavailable, platform_funding_unavailable, platform_review, pricing_amount_below_minimum, pricing_fee_at_or_above_amount, pricing_not_authorized, pricing_not_configured, processing_not_enabled, processing_restricted, processor_not_configured, provisioning, requirements_due, seller_origin_unsupported, tax_category_required. When code is OPERATION_IN_PROGRESS, one of: delivery_selection_materializing, reader_busy, reader_screen_clear_unresolved, sandbox_resetting. When code is PAYMENT_OPTION_UNAVAILABLE, one of: action_window_too_short, amount_out_of_range, bounded_inventory_guarantee_not_supported, capability_blocked, capability_not_active, capability_pending, disabled_by_merchant_settings, disabled_by_platform_policy, merchant_account_action_required, merchant_payments_disabled, payment_account_context_invalid, payment_account_setup_incomplete, payment_option_access_not_provisioned, payment_option_activation_pending, payment_option_not_available, payment_option_not_in_plan, platform_funding_unavailable, requirements_due, risk_action_unsupported, transaction_purpose_unresolved. When code is PAYMENT_PROCESSING_UNAVAILABLE, one of: payment_not_started, platform_funding_unavailable. When code is PROMOTION_DECLINED, one of: already_applied, automatic_disabled, buy_item_missing, code_invalid, code_required, codes_disabled, currency_mismatch, customer_limit_reached, customer_mismatch, customer_required, exhausted, expired, inactive, max_promotions_reached, minimum_not_met, no_discountable_balance, not_combinable, not_eligible, not_yet_started, recurrence_completed, superseded, superseded_by_better_offer, superseded_by_higher_priority, unknown_type. When code is RATE_LIMIT_EXCEEDED, one of: card_payments_in_progress. When code is RESOURCE_IN_USE, one of: selected_by_active_variants, subscription_balance_due, subscription_payment_pending, subscription_renewal. When code is RESOURCE_NOT_FOUND, one of: email_missing, resource_in_different_environment. When code is SERVICE_UNAVAILABLE, one of: outcome_unknown, processor_unavailable, repair_required, template_not_configured. Additional reasons may be added within an API version. For an unfamiliar reason, use the recovery guidance for the top-level code and follow remediation. Value enum: "account_closed", "account_rejected", "account_sessions_unavailable", "account_setup_repair_required", "account_setup_unavailable", "action_window_too_short", "active_imports", "active_readers", "address_unpriced", "advance_limit_exceeded", "already_applied", "amount_out_of_range", "archived", "attempt_superseded", "audience_mismatch", "authorization_expired", "automatic_disabled", "automatic_tax_category_unsupported", "backorder_limit_reached", "bank_return_not_contestable", "billing_suspended", "bounded_inventory_guarantee_not_supported", "business_address_required", "buy_item_missing", "buyer_daily", "calculation_expired", "caller_rates_required", "cancellation_scheduled", "capability_blocked", "capability_not_active", "capability_not_requested", "capability_pending", "capability_unavailable", "card_balance", "card_daily", "card_payments_in_progress", "checkout_launch_token_restricted", "checkout_recovery_attempt_mismatch", "checkout_recovery_restricted", "checkout_session_order_mismatch", "checkout_session_payment_required", "checkout_tax_calculations", "choice_group_unavailable", "code_invalid", "code_required", "codes_disabled", "configuration_required", "confirmation_token_unusable", "consecutive_skips", "context_mismatch", "credit_exceeds_charge", "credit_limit", "credit_note_refund_retry_exhausted", "credit_note_tax_reconciliation_required", "currency_mismatch", "customer_account_mode_conflict", "customer_limit_reached", "customer_mismatch", "customer_required", "customer_tax_exemptions", "customer_verification_required", "daily_demo_sessions", "daily_gift_card_purchases", "dashboard_sign_in_required", "default_environment_required", "delivery_frozen", "delivery_hold", "delivery_requirement_changes", "delivery_selection_materializing", "delivery_selection_replacements", "demo_session_route_not_allowed", "dependency_revoked", "derived_from_packages", "destination_changed", "destination_not_served", "device_reader_already_exists", "direct_owner_required", "disabled_by_merchant_settings", "disabled_by_platform_policy", "disclosure_changed", "dispute_payment_unavailable", "email_missing", "enabled_risk_rules", "end_after_reached", "environment_grant_required", "environment_mismatch", "environment_not_granted", "evidence_deadline_passed", "exhausted", "existing_order_checkout", "expansion_not_permitted", "expired", "external_billing_schedule", "external_paid_orders", "field_locked", "final_sale", "first_period_unpaid", "frozen_at_not_later", "full_access_required", "funded_by_exchange", "gift_card_tender_ineligible", "hardware_fingerprint_already_exists", "holds_refunded_units", "image_fetch_failed", "image_format_unsupported", "image_ingestion_restart_required", "image_source_not_public", "image_storage", "image_too_large", "image_url_invalid", "import_type_not_removable", "in_progress", "inactive", "input_required", "install_scope_not_granted", "insufficient_available_value", "inventory_wait", "invoice_collection_unavailable", "invoice_finalized", "invoice_line_unpaid", "issuer_unavailable", "jwt_signing_not_enabled", "license_key_activations", "linked_key_not_allowed", "live_mode_required", "location_ineligible", "location_limit", "loyalty_rewards", "loyalty_rewards_per_order", "malformed", "managed_by_owner", "managed_externally", "max_promotions_reached", "merchant_access_required", "merchant_account_action_required", "merchant_adjustments_daily", "merchant_credential_required", "merchant_hosted_customer_accounts", "merchant_imports_daily", "merchant_managed_email", "merchant_payments_disabled", "merchant_role_insufficient", "merchant_signups", "method_unavailable", "minimum_charge", "minimum_not_met", "mixed_tax_treatment", "mode_mismatch", "monthly_tax_calculations", "no_balance_due", "no_discountable_balance", "non_returnable_item", "not_checkout_session", "not_combinable", "not_eligible", "not_enrolled", "not_itemized", "not_offered", "not_paused", "not_permitted", "not_yet_started", "nothing_to_remove", "notification_contact_confirmations", "notification_contacts", "offer_subscription", "on_hold", "onboarding_required", "option_expired", "order_edit_balance_due", "order_edit_pending", "organization_membership_required", "organization_role_insufficient", "out_of_order", "outcome_unknown", "owned_merchants", "owner_identity_conflict", "owner_workflow_required", "package_empty", "page_origin_required", "paid_period_required", "partner_app_credentials", "partner_app_install_links", "payload_expired", "payment_account_context_invalid", "payment_account_disconnected", "payment_account_setup_incomplete", "payment_attempts_exhausted", "payment_collected", "payment_disputed", "payment_intents_per_order", "payment_link_completions", "payment_method_not_reusable", "payment_method_required", "payment_not_started", "payment_option_access_not_provisioned", "payment_option_activation_pending", "payment_option_not_available", "payment_option_not_in_plan", "payment_required", "payment_retries_per_period", "payment_split_consent_required", "payment_splits_unavailable", "payout_contents_need_review", "payout_defaults_managed_externally", "pending_reports", "period_end_unavailable", "plan_change_scheduled", "platform_capability_inactive", "platform_fee_consent_required", "platform_funding_unavailable", "platform_onboarding_required", "platform_pending_review", "platform_rejected", "platform_review", "prepaid_deliveries_remaining", "previous_refund_failed", "price_list_prices", "pricing_amount_below_minimum", "pricing_fee_at_or_above_amount", "pricing_not_authorized", "pricing_not_configured", "processing_not_enabled", "processing_restricted", "processor_not_configured", "processor_unavailable", "product_variants", "proof_rejected", "proof_required", "provider_action_unsupported", "provisioning", "quantity_not_carried", "quantity_unavailable", "quote_expired", "quote_revoked", "quote_stale", "rate_callback_failed", "rate_unavailable", "reader_busy", "reader_declines_per_payment", "reader_offline", "reader_screen_clear_unresolved", "reader_type_not_supported", "reader_unavailable", "receipt_recipients", "reconciliation_required", "recurrence_completed", "redemption_disabled", "refund_created", "refund_unavailable", "refund_window_expired", "rejected_entries", "repair_required", "request_blocked", "requirements_due", "resource_in_different_environment", "restricted", "return_checkout", "return_owned", "return_tax_mismatch", "revoked", "risk_action_unsupported", "role_not_assignable", "sales_not_started", "sandbox_email_recipients", "sandbox_not_accessible", "sandbox_reset_failed", "sandbox_resetting", "sandbox_selection_forbidden", "saved_card_codes", "scope_not_granted", "scope_not_held", "secret_not_issued", "selected_by_active_variants", "selection_changed", "selection_expired", "self_role_edit_forbidden", "seller_not_ready", "seller_origin_unsupported", "session_ended", "shops", "simulated_reader_required", "status_not_reached", "stock_at_risk", "store_credit_unavailable", "subscription_balance_due", "subscription_owned", "subscription_payment_pending", "subscription_renewal", "subscription_terms_locked", "superseded", "superseded_by_better_offer", "superseded_by_higher_priority", "tax_callback_failed", "tax_category_required", "tax_destination_committed", "tax_destination_unsupported", "template_not_configured", "terminal_status", "test_clock_subscriptions", "test_event", "test_mode_required", "transaction_purpose_unresolved", "transport_mismatch", "trial_in_progress", "unknown", "unknown_type", "unsupported_state", "variant_not_targeted", "verification_attempts", "verification_codes", "verification_required", "webhook_event_streams", "webhook_listener_signatures_daily", "window_expired", "workload_identities", "wrong_credential_type".
     * @return ?string
     */
    public function getReason(): ?string { return $this->get('reason'); }
    public function hasReason(): bool { return $this->has('reason'); }
    /** Recovery guidance for this failure: whether retrying can succeed and what to do next. Omitted on the details of INVALID_REQUEST, where the error's own remediation applies to every input. Recovery guidance for an error: whether and how to `retry`, plus next steps and suggested actions.
     * @return ?ErrorRemediation
     */
    public function getRemediation(): ?ErrorRemediation { return $this->get('remediation'); }
    public function hasRemediation(): bool { return $this->has('remediation'); }
    /** Whole-number quantity submitted by the caller when a quantity-bearing operation conflicts with current capacity; fractional quantities are not supported. Format: int64.
     * @return ?int
     */
    public function getRequestedQuantity(): ?int { return $this->get('requested_quantity'); }
    public function hasRequestedQuantity(): bool { return $this->has('requested_quantity'); }
    /** The amount required by the failed check. On INVALID_REQUEST for a refund tender allocation total mismatch, this is the amount the allocations must add up to. On PROMOTION_DECLINED with reason minimum_not_met, this is the minimum purchase amount. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?MoneyValue
     */
    public function getRequiredMoney(): ?MoneyValue { return $this->get('required_money'); }
    public function hasRequiredMoney(): bool { return $this->has('required_money'); }
    /** Points the requested loyalty posting or reward needs. Format: int64.
     * @return ?int
     */
    public function getRequiredPoints(): ?int { return $this->get('required_points'); }
    public function hasRequiredPoints(): bool { return $this->has('required_points'); }
    /** Merchant roles that grant the required capability on merchant_role_insufficient. Possible values are owner, admin, operator, developer, viewer, check_in, bookkeeper, and fulfillment. [] (Value): string.
     * @return ?list<string>
     */
    public function getRequiredRoles(): ?array { return $this->get('required_roles'); }
    public function hasRequiredRoles(): bool { return $this->has('required_roles'); }
    /** Shipping total computed for the new destination, when available. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?MoneyValue
     */
    public function getRequotedShippingMoney(): ?MoneyValue { return $this->get('requoted_shipping_money'); }
    public function hasRequotedShippingMoney(): bool { return $this->has('requoted_shipping_money'); }
    /** Tax total computed for the new destination, when available. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?MoneyValue
     */
    public function getRequotedTaxMoney(): ?MoneyValue { return $this->get('requoted_tax_money'); }
    public function hasRequotedTaxMoney(): bool { return $this->has('requoted_tax_money'); }
    /** RFC 3339 instant when a quota or card payment protection window resets. Present when Flint knows the reset time. Format: date-time.
     * @return ?string
     */
    public function getResetsAt(): ?string { return $this->get('resets_at'); }
    public function hasResetsAt(): bool { return $this->has('resets_at'); }
    /** ID of the referenced public resource, when available.
     * @return ?string
     */
    public function getResourceId(): ?string { return $this->get('resource_id'); }
    public function hasResourceId(): bool { return $this->has('resource_id'); }
    /** Public resource named by RESOURCE_NOT_FOUND or a generic conflict: a ResourceType value, or resource when the resource has no public type.
     * @return ?string
     */
    public function getResourceType(): ?string { return $this->get('resource_type'); }
    public function hasResourceType(): bool { return $this->has('resource_type'); }
    /** Restrictions that prevented this gift card action, in the same shape as GiftCard.restrictions. Sent on ACTION_NOT_ALLOWED with reason restricted. [] (Value): {@see GiftCardRestriction}. A restriction on a gift card, either a merchant freeze or a funding dispute, with its reason or dispute details.
     * @return ?list<GiftCardRestriction>
     */
    public function getRestrictions(): ?array { return $this->get('restrictions'); }
    public function hasRestrictions(): bool { return $this->has('restrictions'); }
    /** Caller's effective merchant role on merchant_role_insufficient. Possible values are owner, admin, operator, developer, viewer, check_in, bookkeeper, and fulfillment.
     * @return ?string
     */
    public function getRole(): ?string { return $this->get('role'); }
    public function hasRole(): bool { return $this->has('role'); }
    /** Sandbox the referenced connected app install must authorize for a test-mode link. pattern: ^(test|menv)_[0-9A-HJKMNP-TV-Z]{26}$.
     * @return ?string
     */
    public function getSandboxId(): ?string { return $this->get('sandbox_id'); }
    public function hasSandboxId(): bool { return $this->has('sandbox_id'); }
    /** Canonical public scope rejected by validation, when the detail concerns one scope.
     * @return ?string
     */
    public function getScope(): ?string { return $this->get('scope'); }
    public function hasScope(): bool { return $this->has('scope'); }
    /** Complete route or delegation scope requirement for an INSUFFICIENT_SCOPE error. The scopes an authorization decision required and whether `all` or `any` of them were needed, returned in error details.
     * @return ?ScopeRequirement
     */
    public function getScopeRequirement(): ?ScopeRequirement { return $this->get('scope_requirement'); }
    public function hasScopeRequirement(): bool { return $this->has('scope_requirement'); }
    /** Resources offered for the field named by param under INVALID_REQUEST. Submit one of their resource_id values. [] (Value): {@see SelectableErrorResource}. A resource the caller can select for a request field.
     * @return ?list<SelectableErrorResource>
     */
    public function getSelectableResources(): ?array { return $this->get('selectable_resources'); }
    public function hasSelectableResources(): bool { return $this->has('selectable_resources'); }
    /** Committed shipping total on the paid order when its destination cannot change without repricing. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?MoneyValue
     */
    public function getShippingMoney(): ?MoneyValue { return $this->get('shipping_money'); }
    public function hasShippingMoney(): bool { return $this->has('shipping_money'); }
    /** Whole-number quantity; fractional quantities are not supported. Format: int64.
     * @return ?int
     */
    public function getShortageQuantity(): ?int { return $this->get('shortage_quantity'); }
    public function hasShortageQuantity(): bool { return $this->has('shortage_quantity'); }
    /** Amount from your request that failed the check. On INVALID_REQUEST for a refund tender allocation total mismatch, this is the sum of the submitted allocations. On ACTION_NOT_ALLOWED with reconciliation_required, the unpaid tip the payment would have to carry. On VERSION_CONFLICT or LIMIT_EXCEEDED, the expected_outstanding_money you sent, or the total of the selected payment legs when they do not fit the outstanding balance. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?MoneyValue
     */
    public function getSubmittedMoney(): ?MoneyValue { return $this->get('submitted_money'); }
    public function hasSubmittedMoney(): bool { return $this->has('submitted_money'); }
    /** Absolute source sequence submitted for this inventory count line. Format: uint64. minimum: 0.
     * @return ?int
     */
    public function getSubmittedSourceObservationSequence(): ?int { return $this->get('submitted_source_observation_sequence'); }
    public function hasSubmittedSourceObservationSequence(): bool { return $this->has('submitted_source_observation_sequence'); }
    /** Concrete corrective actions for this validation error. [] (Value): string.
     * @return ?list<string>
     */
    public function getSuggestions(): ?array { return $this->get('suggestions'); }
    public function hasSuggestions(): bool { return $this->has('suggestions'); }
    /** Actions accepted for the current resource state. [] (Value): string.
     * @return ?list<string>
     */
    public function getSupportedActions(): ?array { return $this->get('supported_actions'); }
    public function hasSupportedActions(): bool { return $this->has('supported_actions'); }
    /** On INVALID_REQUEST with param Flint-Version, and on API_VERSION_RETIRED, the API versions you can use now. [] (Value): string.
     * @return ?list<string>
     */
    public function getSupportedApiVersions(): ?array { return $this->get('supported_api_versions'); }
    public function hasSupportedApiVersions(): bool { return $this->has('supported_api_versions'); }
    /** Committed tax total on a paid order when its destination cannot change without repricing. Monetary amount represented as integer minor units plus an ISO 4217 currency code.
     * @return ?MoneyValue
     */
    public function getTaxMoney(): ?MoneyValue { return $this->get('tax_money'); }
    public function hasTaxMoney(): bool { return $this->has('tax_money'); }
    /** Delivery eligibility reason on ACTION_NOT_ALLOWED with reason method_unavailable, destination_not_served, or configuration_required, when the selected method is unavailable. Value enum: "automatic_tax_origin_unsupported", "dependency_revoked", "destination_not_served", "pickup_unavailable", "no_window_available", "eligibility_no_match", "method_type_not_allowed", "pricing_unavailable", "inventory_unavailable".
     * @return ?string
     */
    public function getUnavailableReason(): ?string { return $this->get('unavailable_reason'); }
    public function hasUnavailableReason(): bool { return $this->has('unavailable_reason'); }
    /** How many seconds an identity verification lasts for this request, on IDENTITY_VERIFICATION_REQUIRED. Verify again when verified_at is older than this. Format: int64.
     * @return ?int
     */
    public function getVerificationMaxAgeSeconds(): ?int { return $this->get('verification_max_age_seconds'); }
    public function hasVerificationMaxAgeSeconds(): bool { return $this->has('verification_max_age_seconds'); }
    /** When the calling user session last verified the user's identity, on IDENTITY_VERIFICATION_REQUIRED. Dashboard sessions report it to the minute. Omitted when the session has no recorded verification. Format: date-time.
     * @return ?string
     */
    public function getVerifiedAt(): ?string { return $this->get('verified_at'); }
    public function hasVerifiedAt(): bool { return $this->has('verified_at'); }
}

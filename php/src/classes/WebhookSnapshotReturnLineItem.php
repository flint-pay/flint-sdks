<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read int $accepted_quantity
 * @property-read list<string> $allowed_resolution_types
 * @property-read int $approved_quantity
 * @property-read ?string $automatic_resolution_type
 * @property-read int $available_resolution_quantity
 * @property-read list<BundleComponent> $bundle_components
 * @property-read ?string $bundle_id
 * @property-read ?string $buyer_note
 * @property-read int $canceled_quantity
 * @property-read string $created_at
 * @property-read ?ReturnActor $decided_by
 * @property-read ?string $decision_at
 * @property-read ?string $decline_reason
 * @property-read ?string $decline_reason_message
 * @property-read int $declined_quantity
 * @property-read ?string $description
 * @property-read int $dispositioned_quantity
 * @property-read ReturnLineItemEligibility $eligibility
 * @property-read WebhookSnapshotFulfillment|null $fulfillment
 * @property-read string $fulfillment_id
 * @property-read int $handed_off_quantity
 * @property-read ?Image $image
 * @property-read int $inspected_quantity
 * @property-read ?string $inspection_waived_at
 * @property-read ?ReturnActor $inspection_waived_by
 * @property-read ?string $inspection_waiver_reason
 * @property-read ?string $inspection_waiver_reason_message
 * @property-read ?bool $is_inspection_required
 * @property-read bool $is_policy_overridden
 * @property-read string $merchandise_status
 * @property-read list<OrderLineItemModifier> $modifiers
 * @property-read string $name
 * @property-read string $order_id
 * @property-read string $order_line_item_id
 * @property-read ?string $overridden_at
 * @property-read ?ReturnActor $overridden_by
 * @property-read ?string $override_reason
 * @property-read ?string $override_reason_message
 * @property-read ?string $product_id
 * @property-read int $received_quantity
 * @property-read ?string $receiving_location_id
 * @property-read int $rejected_quantity
 * @property-read ?string $release_timing
 * @property-read int $requested_quantity
 * @property-read ?string $requested_resolution_type
 * @property-read ?string $requested_variant
 * @property-read ?string $requested_variant_id
 * @property-read ?string $requested_variant_name
 * @property-read string $resolution_status
 * @property-read int $resolved_quantity
 * @property-read string $return_id
 * @property-read string $return_line_item_id
 * @property-read ReturnReason|null $return_reason
 * @property-read string $return_reason_handle
 * @property-read string $return_reason_id
 * @property-read string $return_reason_name
 * @property-read int $return_required_quantity
 * @property-read list<string> $return_resolution_ids
 * @property-read ReturnLineItemValue $return_value
 * @property-read int $review_required_quantity
 * @property-read list<SelectedProductOption> $selected_options
 * @property-read ?string $sku
 * @property-read string $status
 * @property-read list<string> $supported_actions
 * @property-read string $updated_at
 * @property-read ?string $variant_id
 * Presence-aware response; omitted optional fields return null. */
final class WebhookSnapshotReturnLineItem extends Model {
    /** @param array{'accepted_quantity': int, 'allowed_resolution_types': list<string>, 'approved_quantity': int, 'automatic_resolution_type'?: string, 'available_resolution_quantity': int, 'bundle_components': list<mixed>, 'bundle_id'?: string, 'buyer_note'?: string, 'canceled_quantity': int, 'created_at': string, 'decided_by'?: mixed, 'decision_at'?: string, 'decline_reason'?: string, 'decline_reason_message'?: string, 'declined_quantity': int, 'description'?: string, 'dispositioned_quantity': int, 'eligibility': mixed, 'fulfillment'?: mixed, 'fulfillment_id': string, 'handed_off_quantity': int, 'image'?: mixed, 'inspected_quantity': int, 'inspection_waived_at'?: string, 'inspection_waived_by'?: mixed, 'inspection_waiver_reason'?: string, 'inspection_waiver_reason_message'?: string, 'is_inspection_required'?: bool, 'is_policy_overridden': bool, 'merchandise_status': string, 'modifiers': list<mixed>, 'name': string, 'order_id': string, 'order_line_item_id': string, 'overridden_at'?: string, 'overridden_by'?: mixed, 'override_reason'?: string, 'override_reason_message'?: string, 'product_id'?: string, 'received_quantity': int, 'receiving_location_id'?: string, 'rejected_quantity': int, 'release_timing'?: string, 'requested_quantity': int, 'requested_resolution_type'?: string, 'requested_variant'?: string, 'requested_variant_id'?: string, 'requested_variant_name'?: string, 'resolution_status': string, 'resolved_quantity': int, 'return_id': string, 'return_line_item_id': string, 'return_reason'?: mixed, 'return_reason_handle': string, 'return_reason_id': string, 'return_reason_name': string, 'return_required_quantity': int, 'return_resolution_ids': list<string>, 'return_value': mixed, 'review_required_quantity': int, 'selected_options': list<mixed>, 'sku'?: string, 'status': string, 'supported_actions': list<string>, 'updated_at': string, 'variant_id'?: string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('WebhookSnapshotReturnLineItem')); }
    /** Inspected units that were accepted. Whole-number quantity; fractional quantities are not supported. Format: int64.
     * @return int
     */
    public function getAcceptedQuantity(): int { return $this->get('accepted_quantity'); }
    public function hasAcceptedQuantity(): bool { return $this->has('accepted_quantity'); }
    /** Resolution types that can settle this line's approved quantity. [] enum: "refund", "exchange", "replacement", "no_monetary_action", "store_credit". [] (Value): string.  Value enum: "refund", "exchange", "replacement", "no_monetary_action", "store_credit".
     * @return list<string>
     */
    public function getAllowedResolutionTypes(): array { return $this->get('allowed_resolution_types'); }
    public function hasAllowedResolutionTypes(): bool { return $this->has('allowed_resolution_types'); }
    /** Units the decision approved. Whole-number quantity; fractional quantities are not supported. Format: int64.
     * @return int
     */
    public function getApprovedQuantity(): int { return $this->get('approved_quantity'); }
    public function hasApprovedQuantity(): bool { return $this->has('approved_quantity'); }
    /** The refund, store_credit, or no_monetary_action resolution Flint creates and confirms automatically. Absent when the merchant resolves manually. Value enum: "refund", "store_credit", "no_monetary_action".
     * @return ?string
     */
    public function getAutomaticResolutionType(): ?string { return $this->get('automatic_resolution_type'); }
    public function hasAutomaticResolutionType(): bool { return $this->has('automatic_resolution_type'); }
    /** Approved quantity that can still be assigned to a new resolution. Every non-canceled resolution reserves its line quantity, including proposed, pending, action-required, failed, and completed resolutions. Whole-number quantity; fractional quantities are not supported. Format: int64.
     * @return int
     */
    public function getAvailableResolutionQuantity(): int { return $this->get('available_resolution_quantity'); }
    public function hasAvailableResolutionQuantity(): bool { return $this->has('available_resolution_quantity'); }
    /** Components of the bundle the line was sold from. [] (Value): {@see BundleComponent}. An item included in a bundle.
     * @return list<BundleComponent>
     */
    public function getBundleComponents(): array { return $this->get('bundle_components'); }
    public function hasBundleComponents(): bool { return $this->has('bundle_components'); }
    /** ID of the bundle the line was sold from.
     * @return ?string
     */
    public function getBundleId(): ?string { return $this->get('bundle_id'); }
    public function hasBundleId(): bool { return $this->has('bundle_id'); }
    /** Note the buyer gave about this line. Some return reasons require one.
     * @return ?string
     */
    public function getBuyerNote(): ?string { return $this->get('buyer_note'); }
    public function hasBuyerNote(): bool { return $this->has('buyer_note'); }
    /** Approved units canceled later. Whole-number quantity; fractional quantities are not supported. Format: int64.
     * @return int
     */
    public function getCanceledQuantity(): int { return $this->get('canceled_quantity'); }
    public function hasCanceledQuantity(): bool { return $this->has('canceled_quantity'); }
    /** RFC3339 timestamp. Format: date-time.
     * @return string
     */
    public function getCreatedAt(): string { return $this->get('created_at'); }
    public function hasCreatedAt(): bool { return $this->has('created_at'); }
    /** Who recorded the decision on this line. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID.
     * @return ?ReturnActor
     */
    public function getDecidedBy(): ?ReturnActor { return $this->get('decided_by'); }
    public function hasDecidedBy(): bool { return $this->has('decided_by'); }
    /** RFC3339 timestamp. Format: date-time.
     * @return ?string
     */
    public function getDecisionAt(): ?string { return $this->get('decision_at'); }
    public function hasDecisionAt(): bool { return $this->has('decision_at'); }
    /** Why the line's declined quantity was declined. Value enum: "not_eligible", "quantity_unavailable", "evidence_missing", "suspected_abuse", "merchant_discretion", "other".
     * @return ?string
     */
    public function getDeclineReason(): ?string { return $this->get('decline_reason'); }
    public function hasDeclineReason(): bool { return $this->has('decline_reason'); }
    /** Detail sent with the decline.
     * @return ?string
     */
    public function getDeclineReasonMessage(): ?string { return $this->get('decline_reason_message'); }
    public function hasDeclineReasonMessage(): bool { return $this->has('decline_reason_message'); }
    /** Units the decision declined. Whole-number quantity; fractional quantities are not supported. Format: int64.
     * @return int
     */
    public function getDeclinedQuantity(): int { return $this->get('declined_quantity'); }
    public function hasDeclinedQuantity(): bool { return $this->has('declined_quantity'); }
    /** Description of the item as sold.
     * @return ?string
     */
    public function getDescription(): ?string { return $this->get('description'); }
    public function hasDescription(): bool { return $this->has('description'); }
    /** Units with a successful disposition. Whole-number quantity; fractional quantities are not supported. Format: int64.
     * @return int
     */
    public function getDispositionedQuantity(): int { return $this->get('dispositioned_quantity'); }
    public function hasDispositionedQuantity(): bool { return $this->has('dispositioned_quantity'); }
    /** How the pinned return policy judged this line when the Return was created, with the policy revision it used. Whether a return line is eligible under policy, with the eligible quantity, allowed resolution types, and any policy adjustments.
     * @return ReturnLineItemEligibility
     */
    public function getEligibility(): ReturnLineItemEligibility { return $this->get('eligibility'); }
    public function hasEligibility(): bool { return $this->has('eligibility'); }
    /** Present only when `expand` includes `line_items.fulfillment`; `null` when expanded and there is no related fulfillment. anyOf[1] (Value): {@see WebhookSnapshotFulfillment}. Work required to deliver an order's items. anyOf[2] (Value): null.
     * @return WebhookSnapshotFulfillment|null
     */
    public function getFulfillment(): WebhookSnapshotFulfillment|null { return $this->get('fulfillment'); }
    public function hasFulfillment(): bool { return $this->has('fulfillment'); }
    /** ID of the fulfillment the units were delivered in.
     * @return string
     */
    public function getFulfillmentId(): string { return $this->get('fulfillment_id'); }
    public function hasFulfillmentId(): bool { return $this->has('fulfillment_id'); }
    /** Units the buyer handed off for the trip back. Whole-number quantity; fractional quantities are not supported. Format: int64.
     * @return int
     */
    public function getHandedOffQuantity(): int { return $this->get('handed_off_quantity'); }
    public function hasHandedOffQuantity(): bool { return $this->has('handed_off_quantity'); }
    /** Image of the item as sold. An image with its URL, size, and alt text.
     * @return ?Image
     */
    public function getImage(): ?Image { return $this->get('image'); }
    public function hasImage(): bool { return $this->has('image'); }
    /** Units that have been inspected. Whole-number quantity; fractional quantities are not supported. Format: int64.
     * @return int
     */
    public function getInspectedQuantity(): int { return $this->get('inspected_quantity'); }
    public function hasInspectedQuantity(): bool { return $this->has('inspected_quantity'); }
    /** RFC3339 timestamp. Format: date-time.
     * @return ?string
     */
    public function getInspectionWaivedAt(): ?string { return $this->get('inspection_waived_at'); }
    public function hasInspectionWaivedAt(): bool { return $this->has('inspection_waived_at'); }
    /** Who waived inspection for this line. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID.
     * @return ?ReturnActor
     */
    public function getInspectionWaivedBy(): ?ReturnActor { return $this->get('inspection_waived_by'); }
    public function hasInspectionWaivedBy(): bool { return $this->has('inspection_waived_by'); }
    /** Why inspection was waived for this line. Value enum: "policy_override", "trusted_in_store_handoff", "merchant_review", "other".
     * @return ?string
     */
    public function getInspectionWaiverReason(): ?string { return $this->get('inspection_waiver_reason'); }
    public function hasInspectionWaiverReason(): bool { return $this->has('inspection_waiver_reason'); }
    /** Detail sent when inspection was waived.
     * @return ?string
     */
    public function getInspectionWaiverReasonMessage(): ?string { return $this->get('inspection_waiver_reason_message'); }
    public function hasInspectionWaiverReasonMessage(): bool { return $this->has('inspection_waiver_reason_message'); }
    /** Whether returned units of this line must be inspected.
     * @return ?bool
     */
    public function getIsInspectionRequired(): ?bool { return $this->get('is_inspection_required'); }
    public function hasIsInspectionRequired(): bool { return $this->has('is_inspection_required'); }
    /** Whether the decision overrode the pinned return policy's proposal. `override_reason` says why.
     * @return bool
     */
    public function getIsPolicyOverridden(): bool { return $this->get('is_policy_overridden'); }
    public function hasIsPolicyOverridden(): bool { return $this->has('is_policy_overridden'); }
    /** Where this line's merchandise stands, from handoff through disposition. Value enum: "not_required", "awaiting_handoff", "in_transit", "partially_received", "inspection_required", "partially_inspected", "inspection_review_required", "disposition_required", "resolved".
     * @return string
     */
    public function getMerchandiseStatus(): string { return $this->get('merchandise_status'); }
    public function hasMerchandiseStatus(): bool { return $this->has('merchandise_status'); }
    /** Modifiers selected on the order line, with their prices. [] (Value): {@see OrderLineItemModifier}. A modifier selected on an order line item.
     * @return list<OrderLineItemModifier>
     */
    public function getModifiers(): array { return $this->get('modifiers'); }
    public function hasModifiers(): bool { return $this->has('modifiers'); }
    /** Name of the item as sold.
     * @return string
     */
    public function getName(): string { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
    /** Order that owns order_line_item_id.
     * @return string
     */
    public function getOrderId(): string { return $this->get('order_id'); }
    public function hasOrderId(): bool { return $this->has('order_id'); }
    /** ID of the order line item the units come from.
     * @return string
     */
    public function getOrderLineItemId(): string { return $this->get('order_line_item_id'); }
    public function hasOrderLineItemId(): bool { return $this->has('order_line_item_id'); }
    /** RFC3339 timestamp. Format: date-time.
     * @return ?string
     */
    public function getOverriddenAt(): ?string { return $this->get('overridden_at'); }
    public function hasOverriddenAt(): bool { return $this->has('overridden_at'); }
    /** Who recorded the override. Who performed a return action: a buyer, merchant, integration, or the system, with an optional ID.
     * @return ?ReturnActor
     */
    public function getOverriddenBy(): ?ReturnActor { return $this->get('overridden_by'); }
    public function hasOverriddenBy(): bool { return $this->has('overridden_by'); }
    /** Why the decision overrode the pinned return policy's proposal. Value enum: "customer_service_exception", "policy_correction", "risk_review", "merchant_discretion", "other".
     * @return ?string
     */
    public function getOverrideReason(): ?string { return $this->get('override_reason'); }
    public function hasOverrideReason(): bool { return $this->has('override_reason'); }
    /** Detail sent with the override.
     * @return ?string
     */
    public function getOverrideReasonMessage(): ?string { return $this->get('override_reason_message'); }
    public function hasOverrideReasonMessage(): bool { return $this->has('override_reason_message'); }
    /** ID of the catalog product the item was sold from.
     * @return ?string
     */
    public function getProductId(): ?string { return $this->get('product_id'); }
    public function hasProductId(): bool { return $this->has('product_id'); }
    /** Units that arrived. Whole-number quantity; fractional quantities are not supported. Format: int64.
     * @return int
     */
    public function getReceivedQuantity(): int { return $this->get('received_quantity'); }
    public function hasReceivedQuantity(): bool { return $this->has('received_quantity'); }
    /** ID of the Location the buyer sends the merchandise to. Absent when none has to come back.
     * @return ?string
     */
    public function getReceivingLocationId(): ?string { return $this->get('receiving_location_id'); }
    public function hasReceivingLocationId(): bool { return $this->has('receiving_location_id'); }
    /** Inspected units that were rejected. Whole-number quantity; fractional quantities are not supported. Format: int64.
     * @return int
     */
    public function getRejectedQuantity(): int { return $this->get('rejected_quantity'); }
    public function hasRejectedQuantity(): bool { return $this->has('rejected_quantity'); }
    /** Committed resolution execution gate, filled for every approved line: after_inspection when merchandise and inspection are required, after_receipt when merchandise is required without inspection, or after_approval when merchandise is not required, unless the policy or decision sets a timing explicitly. Applies to every resolution type, including exchanges and replacements. manual is held until a merchant calls POST /v1/return-resolutions/{id}/release. Value enum: "after_approval", "after_handoff", "after_receipt", "after_inspection", "manual".
     * @return ?string
     */
    public function getReleaseTiming(): ?string { return $this->get('release_timing'); }
    public function hasReleaseTiming(): bool { return $this->has('release_timing'); }
    /** Units the request asked to return. Whole-number quantity; fractional quantities are not supported. Format: int64.
     * @return int
     */
    public function getRequestedQuantity(): int { return $this->get('requested_quantity'); }
    public function hasRequestedQuantity(): bool { return $this->has('requested_quantity'); }
    /** Outcome requested for this line when it was created. Absent when none was requested. Value enum: "refund", "exchange", "replacement", "no_monetary_action", "store_credit".
     * @return ?string
     */
    public function getRequestedResolutionType(): ?string { return $this->get('requested_resolution_type'); }
    public function hasRequestedResolutionType(): bool { return $this->has('requested_resolution_type'); }
    /** ID of the variant requested for this exchange. The merchant chooses the replacement and confirms its price during resolution.
     * @return ?string
     */
    public function getRequestedVariant(): ?string { return $this->get('requested_variant'); }
    public function hasRequestedVariant(): bool { return $this->has('requested_variant'); }
    /** ID of the variant requested for this exchange. The merchant chooses the replacement and confirms its price during resolution.
     * @return ?string
     */
    public function getRequestedVariantId(): ?string { return $this->get('requested_variant_id'); }
    public function hasRequestedVariantId(): bool { return $this->has('requested_variant_id'); }
    /** Catalog name of the variant requested for this exchange, when available on a return detail read.
     * @return ?string
     */
    public function getRequestedVariantName(): ?string { return $this->get('requested_variant_name'); }
    public function hasRequestedVariantName(): bool { return $this->has('requested_variant_name'); }
    /** Whether the value for this line's approved quantity has been delivered. Value enum: "not_selected", "pending", "requires_action", "completed", "failed".
     * @return string
     */
    public function getResolutionStatus(): string { return $this->get('resolution_status'); }
    public function hasResolutionStatus(): bool { return $this->has('resolution_status'); }
    /** Units whose resolution has finished. Whole-number quantity; fractional quantities are not supported. Format: int64.
     * @return int
     */
    public function getResolvedQuantity(): int { return $this->get('resolved_quantity'); }
    public function hasResolvedQuantity(): bool { return $this->has('resolved_quantity'); }
    /** ID of the Return this line belongs to.
     * @return string
     */
    public function getReturnId(): string { return $this->get('return_id'); }
    public function hasReturnId(): bool { return $this->has('return_id'); }
    /** Unique identifier for this return line item, prefixed `retli_`.
     * @return string
     */
    public function getReturnLineItemId(): string { return $this->get('return_line_item_id'); }
    public function hasReturnLineItemId(): bool { return $this->has('return_line_item_id'); }
    /** Present only when `expand` includes `line_items.return_reason`; `null` when expanded and there is no related return reason. anyOf[1] (Value): {@see ReturnReason}. A reason customers can select when requesting a return. anyOf[2] (Value): null.
     * @return ReturnReason|null
     */
    public function getReturnReason(): ReturnReason|null { return $this->get('return_reason'); }
    public function hasReturnReason(): bool { return $this->has('return_reason'); }
    /** Handle of the chosen reason, captured when the line is created or its reason changes. Later renames, deactivation or archiving don't change it.
     * @return string
     */
    public function getReturnReasonHandle(): string { return $this->get('return_reason_handle'); }
    public function hasReturnReasonHandle(): bool { return $this->has('return_reason_handle'); }
    /** ID of the reason chosen for this line.
     * @return string
     */
    public function getReturnReasonId(): string { return $this->get('return_reason_id'); }
    public function hasReturnReasonId(): bool { return $this->has('return_reason_id'); }
    /** Name of the chosen reason, captured when the line is created or its reason changes. Later renames, deactivation or archiving don't change it.
     * @return string
     */
    public function getReturnReasonName(): string { return $this->get('return_reason_name'); }
    public function hasReturnReasonName(): bool { return $this->has('return_reason_name'); }
    /** How much of the approved quantity the buyer must physically send back; fractional quantities are not supported. Set 0 for a returnless refund, where the buyer keeps the merchandise and the Return still settles the money. Format: int64.
     * @return int
     */
    public function getReturnRequiredQuantity(): int { return $this->get('return_required_quantity'); }
    public function hasReturnRequiredQuantity(): bool { return $this->has('return_required_quantity'); }
    /** IDs of the resolutions that include this line, oldest first, including failed and canceled resolutions. [] (Value): string.
     * @return list<string>
     */
    public function getReturnResolutionIds(): array { return $this->get('return_resolution_ids'); }
    public function hasReturnResolutionIds(): bool { return $this->has('return_resolution_ids'); }
    /** Value of the line's units, fixed when the line was created: what the buyer paid for them, less what was already refunded or returned. The value of a return line: unit price, subtotal, discount, tax, and total.
     * @return ReturnLineItemValue
     */
    public function getReturnValue(): ReturnLineItemValue { return $this->get('return_value'); }
    public function hasReturnValue(): bool { return $this->has('return_value'); }
    /** Inspected units still waiting for an acceptance decision. Whole-number quantity; fractional quantities are not supported. Format: int64.
     * @return int
     */
    public function getReviewRequiredQuantity(): int { return $this->get('review_required_quantity'); }
    public function hasReviewRequiredQuantity(): bool { return $this->has('review_required_quantity'); }
    /** Variant options selected for the item, such as size and color. [] (Value): {@see SelectedProductOption}. An option and value chosen for a product variant, such as size Large.
     * @return list<SelectedProductOption>
     */
    public function getSelectedOptions(): array { return $this->get('selected_options'); }
    public function hasSelectedOptions(): bool { return $this->has('selected_options'); }
    /** SKU of the item as sold.
     * @return ?string
     */
    public function getSku(): ?string { return $this->get('sku'); }
    public function hasSku(): bool { return $this->has('sku'); }
    /** Where this line stands. Same values and meanings as the Return's `status`, applied to the line. Value enum: "requested", "open", "completed", "declined", "canceled".
     * @return string
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
    /** Actions that can succeed now. Actions the API key or token doesn't have the scope for are left out. For an open line with uncanceled approved quantity, `cancel` is listed while approved quantity remains after accounting for handoff, receipt, inspection, disposition, non-canceled resolutions, and non-voided return shipment allocations. `waive_inspection` is listed while inspection is required and no unit has been inspected. [] enum: "cancel", "waive_inspection". [] (Value): string.  Value enum: "cancel", "waive_inspection".
     * @return list<string>
     */
    public function getSupportedActions(): array { return $this->get('supported_actions'); }
    public function hasSupportedActions(): bool { return $this->has('supported_actions'); }
    /** RFC3339 timestamp. Format: date-time.
     * @return string
     */
    public function getUpdatedAt(): string { return $this->get('updated_at'); }
    public function hasUpdatedAt(): bool { return $this->has('updated_at'); }
    /** ID of the catalog variant the item was sold from.
     * @return ?string
     */
    public function getVariantId(): ?string { return $this->get('variant_id'); }
    public function hasVariantId(): bool { return $this->has('variant_id'); }
}

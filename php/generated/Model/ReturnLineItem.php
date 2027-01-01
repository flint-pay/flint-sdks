<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int $accepted_quantity Inspected units that were accepted. Whole-number quantity; fractional quantities are not supported.
 * @property-read list<'refund'|'exchange'|'replacement'|'no_monetary_action'|'store_credit'|string> $allowed_resolution_types Resolution types that can settle this line's approved quantity. For merchants, also lists `no_monetary_action` once only rejected units are left to settle, even if the decision didn't allow it.
 * @property-read int $approved_quantity Units the decision approved. Whole-number quantity; fractional quantities are not supported.
 * @property-read 'refund'|'store_credit'|'no_monetary_action'|string|null $automatic_resolution_type The refund, store_credit, or no_monetary_action resolution Flint creates and confirms automatically. Absent when the merchant resolves manually.
 * @property-read int $available_resolution_quantity Approved quantity that can still be assigned to a new resolution. Every non-canceled resolution reserves its line quantity, including proposed, pending, action-required, failed, and completed resolutions. Whole-number quantity; fractional quantities are not supported.
 * @property-read list<\Flint\Model\BundleComponent> $bundle_components Components of the bundle the line was sold from.
 * @property-read string|null $bundle_id ID of the bundle the line was sold from.
 * @property-read string|null $buyer_note Note the buyer gave about this line. Some return reasons require one.
 * @property-read int $canceled_quantity Approved units canceled later. Whole-number quantity; fractional quantities are not supported.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read \Flint\Model\ReturnActor|null $decided_by Who recorded the decision on this line.
 * @property-read string|null $decision_at RFC3339 timestamp.
 * @property-read 'not_eligible'|'quantity_unavailable'|'evidence_missing'|'suspected_abuse'|'merchant_discretion'|'other'|string|null $decline_reason Why the line's declined quantity was declined.
 * @property-read string|null $decline_reason_message Detail sent with the decline.
 * @property-read int $declined_quantity Units the decision declined. Whole-number quantity; fractional quantities are not supported.
 * @property-read string|null $description Description of the item as sold.
 * @property-read int $dispositioned_quantity Units with a successful disposition. Whole-number quantity; fractional quantities are not supported.
 * @property-read \Flint\Model\ReturnLineItemEligibility $eligibility How the pinned return policy judged this line when the Return was created, with the policy revision it used.
 * @property-read \Flint\Model\Fulfillment|null $fulfillment Present only when `expand` includes `line_items.fulfillment`; `null` when expanded and there is no related fulfillment.
 * @property-read string $fulfillment_id ID of the fulfillment the units were delivered in.
 * @property-read int $handed_off_quantity Units the buyer handed off for the trip back. Whole-number quantity; fractional quantities are not supported.
 * @property-read \Flint\Model\Image|null $image Image of the item as sold.
 * @property-read int $inspected_quantity Units that have been inspected. Whole-number quantity; fractional quantities are not supported.
 * @property-read string|null $inspection_waived_at RFC3339 timestamp.
 * @property-read \Flint\Model\ReturnActor|null $inspection_waived_by Who waived inspection for this line.
 * @property-read 'policy_override'|'trusted_in_store_handoff'|'merchant_review'|'other'|string|null $inspection_waiver_reason Why inspection was waived for this line.
 * @property-read string|null $inspection_waiver_reason_message Detail sent when inspection was waived.
 * @property-read bool|null $is_inspection_required Whether returned units of this line must be inspected.
 * @property-read bool $is_policy_overridden Whether the decision overrode the pinned return policy's proposal. `override_reason` says why.
 * @property-read 'not_required'|'awaiting_handoff'|'in_transit'|'partially_received'|'inspection_required'|'partially_inspected'|'inspection_review_required'|'disposition_required'|'resolved'|string $merchandise_status Where this line's merchandise stands, from handoff through disposition.
 * @property-read list<\Flint\Model\OrderLineItemModifier> $modifiers Modifiers selected on the order line, with their prices.
 * @property-read string $name Name of the item as sold.
 * @property-read string $order_id Order that owns order_line_item_id.
 * @property-read string $order_line_item_id ID of the order line item the units come from.
 * @property-read string|null $overridden_at RFC3339 timestamp.
 * @property-read \Flint\Model\ReturnActor|null $overridden_by Who recorded the override.
 * @property-read 'customer_service_exception'|'policy_correction'|'risk_review'|'merchant_discretion'|'other'|string|null $override_reason Why the decision overrode the pinned return policy's proposal.
 * @property-read string|null $override_reason_message Detail sent with the override.
 * @property-read string|null $product_id ID of the catalog product the item was sold from.
 * @property-read int $received_quantity Units that arrived. Whole-number quantity; fractional quantities are not supported.
 * @property-read string|null $receiving_location_id ID of the Location the buyer sends the merchandise to. Absent when none has to come back.
 * @property-read int $rejected_quantity Inspected units that were rejected. Whole-number quantity; fractional quantities are not supported.
 * @property-read 'after_approval'|'after_handoff'|'after_receipt'|'after_inspection'|'manual'|string|null $release_timing Committed resolution execution gate, filled for every approved line: after_inspection when merchandise and inspection are required, after_receipt when merchandise is required without inspection, or after_approval when merchandise is not required, unless the policy or decision sets a timing explicitly. Applies to every resolution type, including exchanges and replacements. manual is held until a merchant calls POST /v1/return-resolutions/{id}/release.
 * @property-read int $requested_quantity Units the request asked to return. Whole-number quantity; fractional quantities are not supported.
 * @property-read 'refund'|'exchange'|'replacement'|'no_monetary_action'|'store_credit'|string|null $requested_resolution_type Outcome requested for this line when it was created. Absent when none was requested.
 * @property-read string|null $requested_variant_id ID of the variant requested for this exchange. The merchant chooses the replacement and confirms its price during resolution.
 * @property-read string|null $requested_variant_name Catalog name of the variant requested for this exchange, when available on a return detail read.
 * @property-read 'not_selected'|'pending'|'requires_action'|'completed'|'failed'|string $resolution_status Whether the value for this line's approved quantity has been delivered.
 * @property-read int $resolved_quantity Units whose resolution has finished. Whole-number quantity; fractional quantities are not supported.
 * @property-read string $return_id ID of the Return this line belongs to.
 * @property-read string $return_line_item_id Unique identifier for this return line item, prefixed `retli_`.
 * @property-read \Flint\Model\ReturnReason|null $return_reason Present only when `expand` includes `line_items.return_reason`; `null` when expanded and there is no related return reason.
 * @property-read string $return_reason_handle Handle of the chosen reason, captured when the line is created or its reason changes. Later renames, deactivation or archiving don't change it.
 * @property-read string $return_reason_id ID of the reason chosen for this line.
 * @property-read string $return_reason_name Name of the chosen reason, captured when the line is created or its reason changes. Later renames, deactivation or archiving don't change it.
 * @property-read int $return_required_quantity How much of the approved quantity the buyer must physically send back; fractional quantities are not supported. Set 0 for a returnless refund, where the buyer keeps the merchandise and the Return still settles the money.
 * @property-read list<string> $return_resolution_ids IDs of the resolutions that include this line, oldest first, including failed and canceled resolutions.
 * @property-read \Flint\Model\ReturnLineItemValue $return_value Value of the line's units, fixed when the line was created: what the buyer paid for them, less what was already refunded or returned.
 * @property-read int $review_required_quantity Inspected units still waiting for an acceptance decision. Whole-number quantity; fractional quantities are not supported.
 * @property-read list<\Flint\Model\SelectedProductOption> $selected_options Variant options selected for the item, such as size and color.
 * @property-read string|null $sku SKU of the item as sold.
 * @property-read 'requested'|'open'|'completed'|'declined'|'canceled'|string $status Where this line stands. Same values and meanings as the Return's `status`, applied to the line.
 * @property-read list<'cancel'|'waive_inspection'|string> $supported_actions Actions that can succeed now. Actions the API key or token doesn't have the scope for are left out. For an open line with uncanceled approved quantity, `cancel` is listed while approved quantity remains after accounting for handoff, receipt, inspection, disposition, non-canceled resolutions, and non-voided return shipment allocations. `waive_inspection` is listed while inspection is required and no unit has been inspected.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read string|null $variant_id ID of the catalog variant the item was sold from.
 */
class ReturnLineItem extends \Flint\FlintObject
{
    protected const FIELDS = ['accepted_quantity', 'allowed_resolution_types', 'approved_quantity', 'automatic_resolution_type', 'available_resolution_quantity', 'bundle_components', 'bundle_id', 'buyer_note', 'canceled_quantity', 'created_at', 'decided_by', 'decision_at', 'decline_reason', 'decline_reason_message', 'declined_quantity', 'description', 'dispositioned_quantity', 'eligibility', 'fulfillment', 'fulfillment_id', 'handed_off_quantity', 'image', 'inspected_quantity', 'inspection_waived_at', 'inspection_waived_by', 'inspection_waiver_reason', 'inspection_waiver_reason_message', 'is_inspection_required', 'is_policy_overridden', 'merchandise_status', 'modifiers', 'name', 'order_id', 'order_line_item_id', 'overridden_at', 'overridden_by', 'override_reason', 'override_reason_message', 'product_id', 'received_quantity', 'receiving_location_id', 'rejected_quantity', 'release_timing', 'requested_quantity', 'requested_resolution_type', 'requested_variant_id', 'requested_variant_name', 'resolution_status', 'resolved_quantity', 'return_id', 'return_line_item_id', 'return_reason', 'return_reason_handle', 'return_reason_id', 'return_reason_name', 'return_required_quantity', 'return_resolution_ids', 'return_value', 'review_required_quantity', 'selected_options', 'sku', 'status', 'supported_actions', 'updated_at', 'variant_id'];
    protected const TYPES = [
        'bundle_components' => [\Flint\Model\BundleComponent::class],
        'decided_by' => \Flint\Model\ReturnActor::class,
        'eligibility' => \Flint\Model\ReturnLineItemEligibility::class,
        'fulfillment' => \Flint\Model\Fulfillment::class,
        'image' => \Flint\Model\Image::class,
        'inspection_waived_by' => \Flint\Model\ReturnActor::class,
        'modifiers' => [\Flint\Model\OrderLineItemModifier::class],
        'overridden_by' => \Flint\Model\ReturnActor::class,
        'return_reason' => \Flint\Model\ReturnReason::class,
        'return_value' => \Flint\Model\ReturnLineItemValue::class,
        'selected_options' => [\Flint\Model\SelectedProductOption::class],
    ] + parent::TYPES;
}

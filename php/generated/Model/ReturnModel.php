<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $canceled_at RFC3339 timestamp.
 * @property-read \Flint\Model\ReturnActor|null $canceled_by Who canceled the Return.
 * @property-read 'buyer_request'|'merchant_request'|'duplicate'|'expired'|'created_in_error'|'other'|string|null $cancellation_reason Why the Return was canceled.
 * @property-read string|null $cancellation_reason_message Detail sent with the cancellation. Merchant reads only.
 * @property-read string|null $completed_at RFC3339 timestamp.
 * @property-read \Flint\Model\ReturnActor|null $completed_by Who completed the Return. `system` when Flint completed it automatically.
 * @property-read list<\Flint\Model\ReturnCompletionBlocker> $completion_blockers What is still owed before the Return can complete. Empty when nothing is.
 * @property-read 'manual'|'automatic'|string|null $completion_mode automatic completes the Return when the last completion blocker clears; manual waits for POST /v1/returns/{return_id}/complete. Reopening a Return sets it to manual.
 * @property-read 'manual_completion'|'exception_waived'|'other'|string|null $completion_reason Why the Return was completed by hand. Absent when Flint completed it automatically.
 * @property-read string|null $completion_reason_message Detail sent when the Return was completed by hand.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read \Flint\Model\ExpandedCustomerSummary|null $customer Present only when `expand` includes `customer`; `null` when expanded and there is no related customer.
 * @property-read string|null $customer_id The customer the Return belongs to.
 * @property-read string|null $decision_at RFC3339 timestamp.
 * @property-read 'pending'|'approved'|'partially_approved'|'declined'|string $decision_status Whether the requested units were approved. `pending` until one decision covers every line.
 * @property-read string|null $external_reference_id Caller-owned identifier for this resource in an external system.
 * @property-read \Flint\Model\ReturnFinancialSummary $financial_summary The Return's money in one place: the value of the returned lines, deductions and credits, and what has been refunded or collected.
 * @property-read list<\Flint\Model\ReturnHandoffRequirement> $handoff_requirements What the buyer still has to send back and where. Each entry leaves the list once it is satisfied, so an empty list means nothing is waiting on the buyer.
 * @property-read string|null $idempotency_key The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource. Buyer routes return only keys from the buyer's namespace.
 * @property-read 'buyer'|'merchant'|'integration'|'system'|string $initiated_by Who created the Return: buyer for a customer session on /v1/me or Flint's hosted account, merchant for a Dashboard user, integration for an API key or partner app, or system for Flint automation. It cannot be sent.
 * @property-read list<\Flint\Model\ReturnLineItem> $line_items The lines being returned.
 * @property-read 'not_required'|'awaiting_handoff'|'in_transit'|'partially_received'|'inspection_required'|'partially_inspected'|'inspection_review_required'|'disposition_required'|'resolved'|'exception'|string $merchandise_status On the Return, the least-finished line's value.
 * @property-read array<string, string> $metadata Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 * @property-read \Flint\Model\ExpandedOrderSummary|null $order Present only when `expand` includes `order`; `null` when expanded and there is no related order.
 * @property-read string $order_id ID of the Order the Return is against.
 * @property-read \Flint\Model\ReturnPolicyEvaluation|null $policy_evaluation How your return policies judged the request when the Return was created.
 * @property-read 'not_selected'|'pending'|'partially_completed'|'requires_action'|'completed'|'failed'|string $resolution_status Whether the buyer has received the value they are owed. Combines the Return's resolutions and its unsettled corrections.
 * @property-read list<string> $return_disposition_ids IDs of every disposition recorded for this Return, oldest first, including failed and canceled dispositions. Expand `return_dispositions` on `GET /v1/returns/{return_id}` to read them inline.
 * @property-read list<\Flint\Model\ReturnDisposition>|null $return_dispositions Present only when `expand` includes `return_dispositions`. The dispositions in `return_disposition_ids`, in the same order.
 * @property-read string $return_id Unique identifier for this return, prefixed `ret_`.
 * @property-read list<string> $return_inspection_ids IDs of every inspection recorded for this Return, oldest first, including superseded inspections. Expand `return_inspections` on `GET /v1/returns/{return_id}` to read them inline.
 * @property-read list<\Flint\Model\ReturnInspection>|null $return_inspections Present only when `expand` includes `return_inspections`. The inspections in `return_inspection_ids`, in the same order.
 * @property-read string $return_number Human-readable number for the Return.
 * @property-read list<string> $return_receipt_ids IDs of every receipt recorded for this Return, oldest first, including superseded receipts. Expand `return_receipts` on `GET /v1/returns/{return_id}` to read them inline.
 * @property-read list<\Flint\Model\ReturnReceipt>|null $return_receipts Present only when `expand` includes `return_receipts`. The receipts in `return_receipt_ids`, in the same order.
 * @property-read list<string> $return_resolution_ids IDs of every resolution created for this Return, oldest first, including failed and canceled resolutions. Expand `return_resolutions` on `GET /v1/returns/{return_id}` to read them inline.
 * @property-read list<\Flint\Model\ReturnResolution>|null $return_resolutions Present only when `expand` includes `return_resolutions`. The resolutions in `return_resolution_ids`, in the same order.
 * @property-read list<string> $shipment_ids IDs of every shipment raised to send this Return's items back, oldest first, including voided shipments. Expand `shipments` on `GET /v1/returns/{return_id}` to read them inline.
 * @property-read list<\Flint\Model\ExpandedShipmentSummary>|null $shipments Present only when `expand` includes `shipments`. Summaries of the shipments in `shipment_ids`, in the same order.
 * @property-read 'requested'|'open'|'completed'|'declined'|'canceled'|string $status Where the whole Return stands. Read `decision_status`, `merchandise_status`, and `resolution_status` for the part you need.
 * @property-read list<'cancel'|'complete'|'decide'|'process'|'reopen'|string> $supported_actions Actions that can succeed now. Actions the API key or token doesn't have the scope for are left out. A Return waiting for a decision lists `decide` and `cancel`. An open Return lists `cancel` only while no units have been received, inspected, dispositioned, or resolved, and it has no current receipts or inspections, non-canceled dispositions or resolutions, or non-voided return shipments. It lists `complete` when `completion_mode` is `manual` and `completion_blockers` is empty. A completed Return lists `reopen`. A declined or canceled Return lists none.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Goes up with every change to the Return. Each activity's `return_version` is the version that activity produced. A write that takes `expected_version` or `expected_return_version` for this Return compares it with this value.
 */
class ReturnModel extends \Flint\FlintObject
{
    protected const FIELDS = ['canceled_at', 'canceled_by', 'cancellation_reason', 'cancellation_reason_message', 'completed_at', 'completed_by', 'completion_blockers', 'completion_mode', 'completion_reason', 'completion_reason_message', 'created_at', 'customer', 'customer_id', 'decision_at', 'decision_status', 'external_reference_id', 'financial_summary', 'handoff_requirements', 'idempotency_key', 'initiated_by', 'line_items', 'merchandise_status', 'metadata', 'order', 'order_id', 'policy_evaluation', 'resolution_status', 'return_disposition_ids', 'return_dispositions', 'return_id', 'return_inspection_ids', 'return_inspections', 'return_number', 'return_receipt_ids', 'return_receipts', 'return_resolution_ids', 'return_resolutions', 'shipment_ids', 'shipments', 'status', 'supported_actions', 'updated_at', 'version'];
    protected const TYPES = [
        'canceled_by' => \Flint\Model\ReturnActor::class,
        'completed_by' => \Flint\Model\ReturnActor::class,
        'completion_blockers' => [\Flint\Model\ReturnCompletionBlocker::class],
        'customer' => \Flint\Model\ExpandedCustomerSummary::class,
        'financial_summary' => \Flint\Model\ReturnFinancialSummary::class,
        'handoff_requirements' => [\Flint\Model\ReturnHandoffRequirement::class],
        'line_items' => [\Flint\Model\ReturnLineItem::class],
        'metadata' => ['*' => null],
        'order' => \Flint\Model\ExpandedOrderSummary::class,
        'policy_evaluation' => \Flint\Model\ReturnPolicyEvaluation::class,
        'return_dispositions' => [\Flint\Model\ReturnDisposition::class],
        'return_inspections' => [\Flint\Model\ReturnInspection::class],
        'return_receipts' => [\Flint\Model\ReturnReceipt::class],
        'return_resolutions' => [\Flint\Model\ReturnResolution::class],
        'shipments' => [\Flint\Model\ExpandedShipmentSummary::class],
    ] + parent::TYPES;
}

<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\BuyerAction> $buyer_actions What the buyer can do with the return, in this order: withdraw, ship_items, then pay_balance. A buyer's read or change through a customer session on /v1/me, or in Flint's buyer account, lists all three every time. Merchant responses and webhooks omit this field. ship_items is required while handoff_requirements is not empty, due by the earliest expires_at there. pay_balance is required while a resolution waits for the buyer's payment.
 * @property-read string|null $canceled_at RFC3339 timestamp.
 * @property-read 'buyer_request'|'merchant_request'|'duplicate'|'expired'|'created_in_error'|'other'|string|null $cancellation_reason Why the Return was canceled.
 * @property-read string|null $completed_at RFC3339 timestamp.
 * @property-read list<\Flint\Model\BuyerReturnCompletionBlocker> $completion_blockers What is still owed before the Return can complete. Empty when nothing is.
 * @property-read 'manual'|'automatic'|string|null $completion_mode automatic completes the Return when the last completion blocker clears; manual waits for POST /v1/returns/{return_id}/complete. Reopening a Return sets it to manual.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string|null $decision_at RFC3339 timestamp.
 * @property-read 'pending'|'approved'|'partially_approved'|'declined'|string $decision_status Whether the requested units were approved. `pending` until one decision covers every line.
 * @property-read \Flint\Model\ReturnFinancialSummary $financial_summary The Return's money in one place: the value of the returned lines, deductions and credits, and what has been refunded or collected.
 * @property-read list<\Flint\Model\BuyerReturnHandoffRequirement> $handoff_requirements What the buyer still has to send back and where. Each entry leaves the list once it is satisfied, so an empty list means nothing is waiting on the buyer.
 * @property-read string|null $idempotency_key The Idempotency-Key of the request that created this resource. `null` when that request sent no key, Flint created the resource, the reader isn't the caller that created it (another app install, a buyer, or the merchant reading an app's or buyer's record), or the caller that created an older record is unknown. Filter its list with `idempotency_key` to find it. Recorded payloads, including replayed responses and webhook events, can return `null`. To find a key that a replay returns as `null`, read the resource. Buyer routes return only keys from your buyer namespace.
 * @property-read 'buyer'|'merchant'|'integration'|'system'|string $initiated_by Who created the Return: buyer for a customer session on /v1/me or Flint's hosted account, merchant for a Dashboard user, integration for an API key or partner app, or system for Flint automation. It cannot be sent.
 * @property-read list<\Flint\Model\BuyerReturnLineItem> $line_items The lines being returned.
 * @property-read 'not_required'|'awaiting_handoff'|'in_transit'|'partially_received'|'inspection_required'|'partially_inspected'|'inspection_review_required'|'disposition_required'|'resolved'|'exception'|string $merchandise_status On the Return, the least-finished line's value.
 * @property-read array<string, mixed> $metadata Always empty for buyer credentials.
 * @property-read string $order_id ID of the Order the Return is against.
 * @property-read 'not_selected'|'pending'|'partially_completed'|'requires_action'|'completed'|'failed'|string $resolution_status Whether the buyer has received the value they are owed. Combines the Return's resolutions and its unsettled corrections.
 * @property-read string $return_id Unique identifier for this return, prefixed `ret_`.
 * @property-read string $return_number Human-readable number for the Return.
 * @property-read list<string> $return_resolution_ids IDs of every resolution created for this Return, oldest first, including failed and canceled resolutions. Expand `return_resolutions` on `GET /v1/returns/{return_id}` to read them inline.
 * @property-read 'requested'|'open'|'completed'|'declined'|'canceled'|string $status Where the whole Return stands. Read `decision_status`, `merchandise_status`, and `resolution_status` for the part you need.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read int $version Goes up with every change to the Return. Each activity's `return_version` is the version that activity produced. A write that takes `expected_version` or `expected_return_version` for this Return compares it with this value.
 */
class BuyerReturn extends \Flint\FlintObject
{
    protected const FIELDS = ['buyer_actions', 'canceled_at', 'cancellation_reason', 'completed_at', 'completion_blockers', 'completion_mode', 'created_at', 'decision_at', 'decision_status', 'financial_summary', 'handoff_requirements', 'idempotency_key', 'initiated_by', 'line_items', 'merchandise_status', 'metadata', 'order_id', 'resolution_status', 'return_id', 'return_number', 'return_resolution_ids', 'status', 'updated_at', 'version'];
    protected const TYPES = [
        'buyer_actions' => [\Flint\Model\BuyerAction::class],
        'completion_blockers' => [\Flint\Model\BuyerReturnCompletionBlocker::class],
        'financial_summary' => \Flint\Model\ReturnFinancialSummary::class,
        'handoff_requirements' => [\Flint\Model\BuyerReturnHandoffRequirement::class],
        'line_items' => [\Flint\Model\BuyerReturnLineItem::class],
        'metadata' => ['*' => null],
    ] + parent::TYPES;
}

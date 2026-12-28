<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int|null $blocking_resource_count Total resources currently blocking deletion, including resources beyond the blocking_resources cap. Included when reading a pending_review or failed request, with zero when there are no blockers.
 * @property-read list<\Flint\Model\ErrorResourceReference>|null $blocking_resources Current non-canceled subscriptions and active or pending payment methods, ordered by resource_type then resource_id and capped at 25 of each type. Included when reading a pending_review or failed request, with an empty array when there are no blockers. List the customer's subscriptions and payment methods to find the remaining resources when blocking_resource_count exceeds this array's length. Approval rechecks the blockers. Saved cascade options can clear matching resources before erasure.
 * @property-read list<string> $canceled_subscription_ids Subscription IDs whose immediate cancellation completed for this request, sorted by ID. Empty when none have completed. Read the request again while processing to see progress.
 * @property-read string $customer_deletion_request_id Stable ID of the tracked deletion request. Use it to retrieve the review and erasure status.
 * @property-read string $customer_id ID of the customer the request would erase.
 * @property-read string|null $decided_at Time of the most recent approve or reject decision. `null` when the request is pending_review or when a pre-existing decision time cannot be determined. Approval sets this before asynchronous erasure finishes; retry approval sets it again.
 * @property-read string|null $decision_reason Merchant's plain-text explanation for rejecting the request, visible to the buyer. `null` when no reason was provided or the customer's personal data has since been erased.
 * @property-read 'blocking_resources_added'|'payment_method_removal_failed'|'payment_provider_deletion_failed'|'processing_failed'|'subscription_cancellation_failed'|string|null $failure_code Machine-readable reason the deletion failed. Present only when status is failed. A failure without a more specific reason uses processing_failed.
 * @property-read string|null $failure_message Flint's explanation and recovery instructions for failure_code. Present only when status is failed.
 * @property-read list<string> $removed_payment_method_ids Payment method IDs whose archival completed for this request, sorted by ID. Empty when none have completed. Read the request again while processing to see progress.
 * @property-read string $requested_at RFC3339 timestamp.
 * @property-read 'buyer'|'merchant'|'import'|null|string|null $requested_by Who opened the request. Import removal opens a request with requested_by set to import. `null` when the source of a pre-existing request cannot be determined.
 * @property-read string|null $resolved_at Unlike decided_at, which records the merchant's decision, this is the time of the most recent resolved outcome: rejected, completed, or failed. Absent while pending_review or processing. Cleared when a failed request is approved again.
 * @property-read string $response_due_at Requested time plus one calendar month in UTC, clamped to the last day of that month. This is the deadline for responding to the buyer's request.
 * @property-read 'retain_required_commerce_records'|string $retention_policy What deletion keeps. `retain_required_commerce_records`: orders, invoices, credit notes, payments, and refunds stay for accounting, tax, and disputes, without the customer's email address or phone number. Issued invoices and credit notes keep the buyer name, billing address, and tax ID they were issued with, because tax law requires them. Orders keep the delivery recipient's name and address. Contact copies created while deletion is finishing are erased within minutes, with another check about 24 hours later.
 * @property-read 'pending_review'|'processing'|'completed'|'rejected'|'failed'|string $status Where the request is in review and erasure.
 * @property-read list<'resolve'|string> $supported_actions Lifecycle actions Flint accepts now, independent of the caller's permissions. Contains resolve while awaiting review, during processing, and when retrying a failed deletion. Empty for completed and rejected requests. Repeating the original decision still succeeds; an opposite decision is refused with field_locked at decision.
 */
class CustomerDeletionRequest extends \Flint\FlintObject
{
    protected const FIELDS = ['blocking_resource_count', 'blocking_resources', 'canceled_subscription_ids', 'customer_deletion_request_id', 'customer_id', 'decided_at', 'decision_reason', 'failure_code', 'failure_message', 'removed_payment_method_ids', 'requested_at', 'requested_by', 'resolved_at', 'response_due_at', 'retention_policy', 'status', 'supported_actions'];
    protected const TYPES = [
        'blocking_resources' => [\Flint\Model\ErrorResourceReference::class],
    ] + parent::TYPES;
}

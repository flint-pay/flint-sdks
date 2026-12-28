<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $failed_at RFC3339 timestamp.
 * @property-read string $refund_id ID of the refund that failed and reopened the review.
 */
class PaymentReviewResolutionFailure extends \Flint\FlintObject
{
    protected const FIELDS = ['failed_at', 'refund_id'];

    /** @return array{failed_at: string, refund_id: string} */
    public function toArray(): array
    {
        return parent::toArray();
    }
}

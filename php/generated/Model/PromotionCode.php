<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read bool $available Whether a buyer can redeem the code right now: the code is active, not expired, and under its max_uses, and its promotion is available.
 * @property-read string $code Code a buyer enters to redeem the promotion.
 * @property-read string $created_at When the promotion code was created, as an RFC3339 timestamp.
 * @property-read string|null $customer_id Only this identified customer can redeem the code. The customer must belong to the same merchant and environment. A checkout may use its merchant-named or email-verified customer; a typed email does not identify a customer. Null when the code is unbound.
 * @property-read string|null $expires_at When the code stops being redeemable, as an absolute RFC3339 timestamp. Omitted when the code does not expire.
 * @property-read int|null $max_uses Maximum number of times this code can be redeemed. Omitted when the code has no redemption limit.
 * @property-read string $merchant_id Identifier of the merchant that owns the promotion code.
 * @property-read array<string, string>|null $metadata Key-value data you attach to the promotion code.
 * @property-read \Flint\Model\Promotion|null $promotion The promotion this code belongs to. Present only when the list request asked for expand=promotion.
 * @property-read string $promotion_code_id Unique identifier for the promotion code.
 * @property-read string $promotion_id Identifier of the promotion this code redeems.
 * @property-read 'active'|'inactive'|'archived'|string $status Lifecycle status: active, inactive, or archived. Set active or inactive with PATCH; DELETE sets archived. An active code can still be unavailable: read available.
 * @property-read string|null $timezone IANA zone the code's times were entered in, used for display. expires_at is an absolute timestamp, so this does not change when the code expires.
 * @property-read 'archived'|'inactive'|'expired'|'exhausted'|'promotion_unavailable'|string|null $unavailable_reason Why available is false. Present only when available is false. The code's own state is reported first; promotion_unavailable means the code is usable but its promotion is not.
 * @property-read string $updated_at When the promotion code was last updated, as an RFC3339 timestamp.
 * @property-read int $uses_count Number of times this code has been redeemed.
 * @property-read int $version Persisted owned-state version. Clock-based availability and expanded resources do not advance this counter.
 */
class PromotionCode extends \Flint\FlintObject
{
    protected const FIELDS = ['available', 'code', 'created_at', 'customer_id', 'expires_at', 'max_uses', 'merchant_id', 'metadata', 'promotion', 'promotion_code_id', 'promotion_id', 'status', 'timezone', 'unavailable_reason', 'updated_at', 'uses_count', 'version'];
    protected const TYPES = [
        'metadata' => ['*' => null],
        'promotion' => \Flint\Model\Promotion::class,
    ] + parent::TYPES;
}

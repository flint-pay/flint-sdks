<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\CardDetails|null $card Brand, expiry and last four digits. Present when type is card.
 * @property-read string|null $created_at RFC3339 timestamp.
 * @property-read string|null $customer_id Customer this payment method belongs to.
 * @property-read string $payment_method_id Unique identifier for this payment method, prefixed `pm_`.
 * @property-read 'pending'|'active'|'expired'|'archived'|'failed'|'locked'|string $status Whether the payment method can be charged. Treat any value other than active as not chargeable, including values added later.
 * @property-read 'card'|string $type Kind of payment method.
 * @property-read string|null $updated_at RFC3339 timestamp.
 */
class ExpandedPaymentMethodSummary extends \Flint\FlintObject
{
    protected const FIELDS = ['card', 'created_at', 'customer_id', 'payment_method_id', 'status', 'type', 'updated_at'];
    protected const TYPES = [
        'card' => \Flint\Model\CardDetails::class,
    ] + parent::TYPES;
}

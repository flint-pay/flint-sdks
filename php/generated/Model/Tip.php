<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money|null $amount_money Fixed tip amount, when the tip is set as an amount.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string|null $description Optional description that stays on the tip for your reporting.
 * @property-read \Flint\Model\Money $effective_amount_money The tip amount the order collects. For a percent tip, the resolved amount.
 * @property-read array<string, string>|null $metadata Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 * @property-read string|null $name Optional name that stays on the tip for your reporting.
 * @property-read string $order_tip_id ID of the tip, prefixed `tip_`.
 * @property-read list<\Flint\Model\TipPaymentIntentAllocation> $payment_intent_allocations How much of the tip each payment intent paid, one entry per payment intent. Flint adds an entry when it records that payment's tip on the order.
 * @property-read int|float|null $percent Tip percentage in percentage points, such as `18` for 18%, when the tip is set as a percent.
 * @property-read \Flint\Model\Money $refunded_money How much of the tip has been refunded.
 * @property-read \Flint\Model\Money $settled_amount_money How much of the tip has been paid.
 * @property-read 'requested'|'paid'|'partially_refunded'|'refunded'|'canceled'|string $status Whether the tip is awaiting payment, paid in full, refunded in part or in full, or canceled before collection.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read list<\Flint\Model\TipValueSettlementAllocation> $value_settlement_allocations How much of the tip gift cards paid, one entry per gift card redemption that included tip money. Empty when no gift card paid any of the tip.
 */
class Tip extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'created_at', 'description', 'effective_amount_money', 'metadata', 'name', 'order_tip_id', 'payment_intent_allocations', 'percent', 'refunded_money', 'settled_amount_money', 'status', 'updated_at', 'value_settlement_allocations'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'effective_amount_money' => \Flint\Model\Money::class,
        'metadata' => ['*' => null],
        'payment_intent_allocations' => [\Flint\Model\TipPaymentIntentAllocation::class],
        'refunded_money' => \Flint\Model\Money::class,
        'settled_amount_money' => \Flint\Model\Money::class,
        'value_settlement_allocations' => [\Flint\Model\TipValueSettlementAllocation::class],
    ] + parent::TYPES;
}

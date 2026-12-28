<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $order_charge_id ID of the order charge whose tax this reverses. Present only in the refund's top-level `tax_breakdown_refunds`.
 * @property-read string $order_id ID of the order that owns this tax breakdown and its line item or charge, when present.
 * @property-read string $tax_breakdown_id ID of the tax breakdown (one jurisdiction's tax) this entry reverses.
 * @property-read \Flint\Model\Money $tax_money Tax reversed for this breakdown.
 */
class RefundTaxBreakdownRefund extends \Flint\FlintObject
{
    protected const FIELDS = ['order_charge_id', 'order_id', 'tax_breakdown_id', 'tax_money'];
    protected const TYPES = [
        'tax_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

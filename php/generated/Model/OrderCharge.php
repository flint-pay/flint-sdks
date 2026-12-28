<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money|null $amount_money Fixed charge amount before charge discounts and tax. Percentage charges use percent instead.
 * @property-read \Flint\Model\Money $applied_money Resolved charge amount after charge discounts and before additive tax.
 * @property-read 'subtotal_pre_discount'|'subtotal_post_discount'|string|null $calculation_basis The amount a percent charge is calculated from.
 * @property-read string $created_at RFC3339 timestamp.
 * @property-read string|null $description Optional description of the charge.
 * @property-read string|null $fulfillment_id ID of the fulfillment this charge belongs to, such as a shipping fee on its shipment.
 * @property-read array<string, string>|null $metadata Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 * @property-read string $name What the buyer sees for this charge at checkout and on receipts.
 * @property-read string $order_charge_id Unique identifier for this order charge, prefixed `och_`.
 * @property-read string $order_id Order that owns this charge, including the source order of an invoice snapshot.
 * @property-read int|float|null $percent Percentage points of the base `calculation_basis` names, such as `3` for 3%. Fixed charges use `amount_money` instead.
 * @property-read \Flint\Model\Money $refundable_money Remaining amount for an ID-only charge refund target. Accounts for original-tender capacity, reversals, accepted refunds, and whole-value edit reservations, including credit transferred to added lines and pending or retryable failed edit refunds. Zero when exhausted. Refund eligibility is checked again on submission.
 * @property-read \Flint\Model\Money $refunded_money Charge amount already refunded.
 * @property-read \Flint\Model\OrderCalculatedChargeTax|null $tax How tax applies to this charge.
 * @property-read \Flint\Model\Money $tax_money Tax calculated for the charge, including any tax already included in its price.
 * @property-read \Flint\Model\Money $total_money Applied charge amount plus tax that is not already included in the price.
 * @property-read 'service_fee'|'delivery_fee'|'shipping_fee'|'handling_fee'|'packaging_fee'|'small_order_fee'|'service_area_fee'|'setup_fee'|'installation_fee'|'cleaning_fee'|'booking_fee'|'reservation_fee'|'ticket_fee'|'fulfillment_fee'|'restocking_fee'|'rush_fee'|'other'|string $type What the charge is for. It classifies the charge in reporting and sets its default tax category.
 * @property-read string $updated_at RFC3339 timestamp.
 */
class OrderCharge extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'applied_money', 'calculation_basis', 'created_at', 'description', 'fulfillment_id', 'metadata', 'name', 'order_charge_id', 'order_id', 'percent', 'refundable_money', 'refunded_money', 'tax', 'tax_money', 'total_money', 'type', 'updated_at'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'applied_money' => \Flint\Model\Money::class,
        'metadata' => ['*' => null],
        'refundable_money' => \Flint\Model\Money::class,
        'refunded_money' => \Flint\Model\Money::class,
        'tax' => \Flint\Model\OrderCalculatedChargeTax::class,
        'tax_money' => \Flint\Model\Money::class,
        'total_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

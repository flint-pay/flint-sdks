<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string $created_at When Flint added this line to the invoice.
 * @property-read string $merchant_billing_invoice_line_item_id Stable identifier of this line item.
 * @property-read string $name Name of the subscription charge or credit.
 * @property-read int $quantity Whole-number quantity; fractional quantities are not supported.
 * @property-read \Flint\Model\Money $total_money Unsigned line total, calculated as quantity multiplied by unit_price_money.
 * @property-read 'subscription'|'credit'|string $type Whether the line adds a subscription charge or applies credit.
 * @property-read \Flint\Model\Money $unit_price_money Unsigned price of one unit. total_money is quantity times this amount.
 */
class MerchantBillingInvoiceLineItem extends \Flint\FlintObject
{
    protected const FIELDS = ['created_at', 'merchant_billing_invoice_line_item_id', 'name', 'quantity', 'total_money', 'type', 'unit_price_money'];
    protected const TYPES = [
        'total_money' => \Flint\Model\Money::class,
        'unit_price_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

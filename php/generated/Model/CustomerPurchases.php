<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<string> $currencies Every currency the customer has paid orders in, sorted. Empty when there are none. Orders in other currencies contribute to this list, paid_order_count, and last_purchase_at.
 * @property-read string $currency Your account's default currency. The money fields count only paid orders in this currency. Uses ISO 4217 currency codes.
 * @property-read string|null $last_purchase_at When collection completed on the customer's most recent paid order, in any currency. Null when the customer has no paid order.
 * @property-read \Flint\Model\SignedMoney $net_collected_money paid_money minus refunded_money minus money lost to disputes. Can be negative.
 * @property-read string $observed_at UTC time the summary was computed, at second precision.
 * @property-read \Flint\Model\Money $paid_money Collected on paid orders in currency, net of reversed payments, before refunds. Excludes return credit applied to replacement orders.
 * @property-read int $paid_order_count Count of paid orders in every currency. These are orders for this customer whose collection has completed. Refunded and disputed orders still count.
 * @property-read \Flint\Model\Money $refunded_money Refunded on those orders, whenever the refund happened.
 */
class CustomerPurchases extends \Flint\FlintObject
{
    protected const FIELDS = ['currencies', 'currency', 'last_purchase_at', 'net_collected_money', 'observed_at', 'paid_money', 'paid_order_count', 'refunded_money'];
    protected const TYPES = [
        'net_collected_money' => \Flint\Model\SignedMoney::class,
        'paid_money' => \Flint\Model\Money::class,
        'refunded_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

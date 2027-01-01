<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money The fixed amount, in the quote's currency.
 * @property-read string|null $description Null when unset.
 * @property-read array<string, string> $metadata Stored caller-owned key-value data. See `MetadataInput` for key, value, and size rules.
 * @property-read string $name Display name.
 * @property-read string $quote_charge_id Quote charge ID.
 * @property-read \Flint\Model\OrderCalculatedChargeTax|null $tax Null when unset.
 * @property-read \Flint\Model\Money $tax_money Total tax included in the price or added to it.
 * @property-read \Flint\Model\Money $total_money Amount after applicable discounts, charges, and tax.
 * @property-read 'service_fee'|'delivery_fee'|'shipping_fee'|'handling_fee'|'packaging_fee'|'small_order_fee'|'service_area_fee'|'setup_fee'|'installation_fee'|'cleaning_fee'|'booking_fee'|'reservation_fee'|'ticket_fee'|'fulfillment_fee'|'restocking_fee'|'rush_fee'|'other'|string $type The kind of line, charge, or tax selection.
 */
class QuoteCharge extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'description', 'metadata', 'name', 'quote_charge_id', 'tax', 'tax_money', 'total_money', 'type'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'metadata' => ['*' => null],
        'tax' => \Flint\Model\OrderCalculatedChargeTax::class,
        'tax_money' => \Flint\Model\Money::class,
        'total_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

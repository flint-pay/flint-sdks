<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read 'flat_amount'|string $calculation_type How the tax is figured: a percentage of the taxable amount, or a fixed amount.
 * @property-read \Flint\Model\Money $flat_money The fixed tax amount. Present on `flat_amount` rows.
 * @property-read string|null $fulfillment_choice_group_id ID of the delivery choice group whose delivery this row's tax covers. On a line item row, the row taxes the share of the line item that group delivers. On a charge row, it taxes that group's delivery charge. Set only on automatic tax rows outside the US, and only when delivery was chosen from a delivery quote. A delivery charge's row gets it only when the `delivery_charge_tax_basis` setting applied as the row was calculated, and a row frozen by payment or by issuing an invoice keeps the value it had. A delivery charge priced with `taxable_items_share` after its delivery choice is no longer available can carry the ID of the fulfillment that holds the charge instead. Omitted on external tax rows and on every other row.
 * @property-read \Flint\Model\TaxJurisdiction $jurisdiction The taxing authority this row's tax is owed to.
 * @property-read string|null $location_id ID of the location whose address was the seller origin for this row's tax: the location the goods leave from, or the pickup location. Set only on automatic tax rows outside the US, for goods and charges that a fulfillment sends from one location. Separate shares of a line item can have different origin locations. Omitted when the tax was sourced from the merchant's legal origin, which covers services, goods with no fulfilling location yet, goods whose fulfillments can't be split by location, a charge whose fulfillments leave from more than one location, and every external tax row.
 * @property-read string|null $order_charge_id ID of the order charge this row taxes. Absent on rows for a line item or a flat order tax.
 * @property-read string $order_id ID of the order this tax row belongs to, including the parent of any order_line_item_id or order_charge_id reference.
 * @property-read string|null $order_line_item_id ID of the order line item this row taxes. Absent on rows for a charge or a flat order tax.
 * @property-read int|float|null $percent Tax rate in percentage points, from 0 to 100 with up to four decimal places: `6.5` is 6.5%. Present on `percentage` rows.
 * @property-read 'additive'|'inclusive'|string $price_mode Whether the price this row taxes already includes the tax.
 * @property-read string $tax_breakdown_id ID of this tax row. A refund names it in `tax_breakdown_refunds` to reverse this row's tax.
 * @property-read \Flint\Model\Money $tax_money The tax this row adds up to. Zero when the amount isn't taxable or the customer is tax-exempt.
 * @property-read 'sales_tax'|'use_tax'|'retail_delivery_fee'|'vat'|'gst'|'hst'|'pst'|'qst'|'none'|string $tax_type The kind of tax this row collects.
 * @property-read 'standard_rated'|'not_taxable'|'customer_exempt'|'tax_disabled'|'location_required'|'calculation_incomplete'|'reverse_charge'|'not_collecting'|'not_supported'|'not_subject_to_tax'|string $taxability_reason Why the row's tax is what it is.
 * @property-read \Flint\Model\Money $taxable_money The amount this row's tax is based on. On an additive percentage row it is the price, on an inclusive row it is the price minus the tax in it, and on a flat row it is the order's taxable amount. Zero when the amount isn't taxable.
 */
class TaxBreakdownFlatAmount extends \Flint\FlintObject
{
    protected const FIELDS = ['calculation_type', 'flat_money', 'fulfillment_choice_group_id', 'jurisdiction', 'location_id', 'order_charge_id', 'order_id', 'order_line_item_id', 'percent', 'price_mode', 'tax_breakdown_id', 'tax_money', 'tax_type', 'taxability_reason', 'taxable_money'];
    protected const TYPES = [
        'flat_money' => \Flint\Model\Money::class,
        'jurisdiction' => \Flint\Model\TaxJurisdiction::class,
        'tax_money' => \Flint\Model\Money::class,
        'taxable_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

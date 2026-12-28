<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\OrderTaxAttention|null $attention Tax information that needs merchant attention. Null when no tax attention is outstanding. Captured payments and refunds remain recorded; contact Flint support before changing tax. Omitted from buyer responses. Always present with merchant credentials.
 * @property-read 'standard'|'connected'|string|null $automatic_profile Identifies which automatic tax behavior applies to this order. connected means the account's tax connection calculated it. standard marks an order calculated before automatic tax required a tax connection.
 * @property-read list<string>|null $available_location_inputs How you can give Flint a tax location while `status` is `requires_location`. `provided` means send `tax.location`.
 * @property-read \Flint\Model\OrderTaxCallbackEvaluation|null $callback_evaluation The tax calculation callback evaluation whose components the order's tax uses. Returned only on a `callback` order after your callback has answered; absent while tax is `requires_location` or `incomplete`, and on orders with nothing to tax.
 * @property-read 'provided'|'callback'|string|null $components_source Where the order's external tax components come from: `provided` when you send them, or `callback` when Flint asks your selected tax calculation callback. Returned only while tax is enabled in external mode; absent for automatic tax and when tax is off.
 * @property-read \Flint\Model\DeliveryChargeTaxCalculationInput|null $delivery_charge_calculation The percentage tax template for checkout-generated delivery charges, including paid pickup. Returned only when tax is enabled in external mode with `components_source` `provided` and a template is set. Existing charges retain their own tax.calculation.
 * @property-read bool $enabled Whether Flint calculates tax for the order. When `false`, `status` is `not_required`.
 * @property-read \Flint\Model\OrderTaxExemption|null $exemption The exemption assessment recorded for this sale, when one exists. Frozen when tax commits; older snapshots omit details that were never recorded.
 * @property-read \Flint\Model\OrderTaxLocation|null $location The order's tax location, once one is established. Flint taxes items and charges without a fulfillment destination of their own there. Omitted when every taxable item and charge is taxed at its own fulfillment destination and those destinations differ, unless you provided one.
 * @property-read 'automatic'|'external'|string $mode Who supplies the tax: Flint's tax connection (`automatic`) or you (`external`).
 * @property-read 'additive'|'inclusive'|string|null $price_mode Whether the order's prices include tax (`inclusive`) or tax is added to them (`additive`). Present on every order Flint renders after 2026-10-20; a response replayed for an idempotent retry of an earlier request omits it. Each line item and charge also states its own mode in `tax.calculation.price_mode`, which decides that item's tax.
 * @property-read \Flint\Model\TaxReverseCharge|null $reverse_charge Set when the buyer accounts for the tax: automatic tax got a reverse-charge result for the customer's tax ID, or an external component sent `taxability_reason` `reverse_charge`. Its rows carry no tax. Invoices freeze it. `null` when no reverse charge applies.
 * @property-read 'not_required'|'requires_location'|'calculated'|'exempt'|'incomplete'|string $status Whether the order's tax is ready. Payment requires `calculated`, `exempt`, or `not_required`.
 * @property-read list<string>|null $supported_countries Read-only. Present only when automatic tax limits the countries this order can be taxed in. Lists the sorted ISO 3166-1 alpha-2 countries it accepts. Empty when automatic tax can't calculate the order anywhere until its setup is fixed. Omitted when automatic tax accepts every country.
 * @property-read list<\Flint\Model\TaxBreakdownFlatAmount|\Flint\Model\TaxBreakdownPercentage>|null $tax_breakdowns One row per jurisdiction for each line item and charge, plus any flat order taxes. External tax always produces rows. Automatic tax produces rows outside the US, one per national or provincial tax; US automatic tax doesn't produce rows.
 */
class OrderTax extends \Flint\FlintObject
{
    protected const FIELDS = ['attention', 'automatic_profile', 'available_location_inputs', 'callback_evaluation', 'components_source', 'delivery_charge_calculation', 'enabled', 'exemption', 'location', 'mode', 'price_mode', 'reverse_charge', 'status', 'supported_countries', 'tax_breakdowns'];
    protected const TYPES = [
        'attention' => \Flint\Model\OrderTaxAttention::class,
        'callback_evaluation' => \Flint\Model\OrderTaxCallbackEvaluation::class,
        'delivery_charge_calculation' => \Flint\Model\DeliveryChargeTaxCalculationInput::class,
        'exemption' => \Flint\Model\OrderTaxExemption::class,
        'location' => \Flint\Model\OrderTaxLocation::class,
        'reverse_charge' => \Flint\Model\TaxReverseCharge::class,
        'tax_breakdowns' => [['calculation_type' => ['flat_amount' => \Flint\Model\TaxBreakdownFlatAmount::class, 'percentage' => \Flint\Model\TaxBreakdownPercentage::class]]],
    ] + parent::TYPES;
}

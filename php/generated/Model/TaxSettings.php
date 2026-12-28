<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $calculation_callback_id The active tax calculation callback selected for this merchant and environment. Switching IDs is atomic. Omitted when no callback is selected.
 * @property-read \Flint\Model\TaxDefaultCalculation|null $default_calculation Replaced as a whole: send every field you want to keep. The calculation an order uses when nothing sets its own: an order created with `POST /v1/orders` without `tax.calculation`, and the orders of checkout sessions, payment links, and subscriptions that set none. A `provided` default applies only to orders you create; the orders Flint creates use automatic tax under it. Omitted when unset, which means automatic.
 * @property-read 'service_fee'|'shipping'|'delivery'|'handling'|'surcharge'|null|string|null $default_delivery_tax_category Charge category inherited by delivery methods that omit charge_tax_category. `null` when no default is set; the category then follows the method type: shipping for shipments, delivery for local delivery, and service_fee for pickup.
 * @property-read bool|null $default_delivery_taxable Taxability of delivery charges for delivery methods that don't set `taxable`. Defaults to true.
 * @property-read bool|null $default_enabled Whether new checkouts and orders calculate tax by default. This does not decide whether an individual line item or delivery charge is taxable. Turning it on, or changing the default calculation while it is on, needs what the default calculation uses: a selected tax calculation callback for an external `callback` default, and an active tax connection for any other, because the orders Flint creates use automatic tax under an automatic or `provided` default.
 * @property-read 'general'|'physical_goods'|'digital_goods'|'software'|'saas'|'services'|'professional_services'|'food'|'prepared_food'|'clothing'|'medical_goods'|'admission'|string|null $default_line_item_tax_category Flint line-item tax category. Effective settings return general when unset, matching the tax engine fallback.
 * @property-read 'additive'|'inclusive'|string|null $default_price_mode Price mode an order takes when it starts calculating tax without its own tax.calculation: when it is created, from a checkout session or payment link, or when tax is turned on later. additive (the default) adds tax to prices, and inclusive treats every line item and charge price as including its tax. Subscription orders, including renewals, stay additive, and orders that already calculate tax keep their mode.
 * @property-read 'full_charge'|'taxable_items_share'|string|null $delivery_charge_tax_basis Automatic tax basis for delivery-method charges. Defaults to full_charge. taxable_items_share taxes the charge in proportion to discounted gross taxable merchandise in its fulfillment group, rounded half up. Explicit taxable:false wins. Direct order charges and external tax are unchanged. Open orders use the setting at their next calculation; committed tax keeps its basis.
 */
class TaxSettings extends \Flint\FlintObject
{
    protected const FIELDS = ['calculation_callback_id', 'default_calculation', 'default_delivery_tax_category', 'default_delivery_taxable', 'default_enabled', 'default_line_item_tax_category', 'default_price_mode', 'delivery_charge_tax_basis'];
    protected const TYPES = [
        'default_calculation' => \Flint\Model\TaxDefaultCalculation::class,
    ] + parent::TYPES;
}

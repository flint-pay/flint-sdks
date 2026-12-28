<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\BuyerInstructionsConfig|null $buyer_instructions Controls whether checkout collects buyer instructions for this method.
 * @property-read 'service_fee'|'shipping'|'delivery'|'handling'|'surcharge'|null|string|null $charge_tax_category Tax category of the delivery charge, which decides its automatic tax and appears in tax records and reporting. Null inherits settings.tax.default_delivery_tax_category; if unset, Flint derives shipping for shipment methods, delivery for local delivery, or service_fee for pickup. Omit it on create to inherit, omit it on PATCH to preserve the current value, or send null to clear it back to inheriting. Automatic tax calculates service_fee, shipping, delivery, handling, and surcharge at the general rate at the charge location, including the store for pickup. `null` when the method inherits the default delivery tax category from settings.
 * @property-read \Flint\Model\DeliveryEligibilityExpression|null $eligibility Conditions that decide where this method is offered. Omit this field to offer the method everywhere the merchant serves.
 * @property-read \Flint\Model\DeliveryEstimateRule $estimate The buyer-visible delivery or pickup estimate. Use type none when the merchant makes no timing promise.
 * @property-read int $minimum_option_lifetime_seconds Minimum remaining quote lifetime required before Flint offers this method. Required for calculated, callback, and caller_supplied pricing; defaults to 0 for other pricing. Must be less than Flint's 15-minute quote lifetime.
 * @property-read \Flint\Model\DeliveryMethodOriginSelectorAllocatedOriginGroup|\Flint\Model\DeliveryMethodOriginSelectorFixedLocation|\Flint\Model\DeliveryMethodOriginSelectorPickupLocationCollection $origin Where delivery starts. A method can use a fixed location or a delivery location set; origin.type determines allocation or buyer pickup behavior.
 * @property-read \Flint\Model\DeliveryPricingStrategyCalculated|\Flint\Model\DeliveryPricingStrategyCallback|\Flint\Model\DeliveryPricingStrategyCallerSupplied|\Flint\Model\DeliveryPricingStrategyFixed|\Flint\Model\DeliveryPricingStrategyRateTable|\Flint\Model\DeliveryPricingStrategyTiered $pricing How Flint calculates the delivery charge.
 * @property-read \Flint\Model\DeliveryMethodConfigurationPublicDetails|null $public_details Buyer-visible structured details supplied by the merchant.
 * @property-read list<'destination_address'|'destination_address.line1'|'destination_address.line2'|'destination_address.city'|'destination_address.state'|'destination_address.postal_code'|'destination_address.country'|'buyer_location'|'buyer_location.address.line1'|'buyer_location.address.line2'|'buyer_location.address.city'|'buyer_location.address.state'|'buyer_location.address.postal_code'|'buyer_location.address.country'|'buyer_location.coordinate'|string>|null $quote_input_fields Address and coordinate fields a callback method requires and is allowed to receive.
 * @property-read list<\Flint\Model\DeliveryRecipientRequirement>|null $recipient_requirements Recipient fields this method asks for. A delivery selection can leave out required fields, but payment needs them.
 * @property-read int $selection_guarantee_seconds How long after evaluation Flint guarantees a selected price, when that is later than the option expiry. Defaults to 0, which uses the option expiry. Fixed, tiered, and rate_table prices for a cart without tracked inventory hold until the checkout's calculation expiry.
 * @property-read list<'AA'|'AE'|'AK'|'AL'|'AP'|'AR'|'AS'|'AZ'|'CA'|'CO'|'CT'|'DC'|'DE'|'FL'|'GA'|'GU'|'HI'|'IA'|'ID'|'IL'|'IN'|'KS'|'KY'|'LA'|'MA'|'MD'|'ME'|'MI'|'MN'|'MO'|'MP'|'MS'|'MT'|'NC'|'ND'|'NE'|'NH'|'NJ'|'NM'|'NV'|'NY'|'OH'|'OK'|'OR'|'PA'|'PR'|'RI'|'SC'|'SD'|'TN'|'TX'|'UM'|'UT'|'VA'|'VI'|'VT'|'WA'|'WI'|'WV'|'WY'|string>|null $tax_exempt_us_states US destinations where this shipment method's shipping charge is exempt from tax. Use uppercase two-letter state codes such as CA. All other destinations use the method's taxable setting or the merchant default. For a taxable shipment method with exemptions, quoting requires a destination country and, for US destinations, a state.
 * @property-read bool|null $taxable Whether the delivery charge is taxable. Null inherits settings.tax.default_delivery_taxable. Omit it on create to inherit, omit it on PATCH to preserve the current value, or send null to clear it back to inheriting. `null` when the method inherits `settings.tax.default_delivery_taxable`.
 */
class DeliveryMethodConfiguration extends \Flint\FlintObject
{
    protected const FIELDS = ['buyer_instructions', 'charge_tax_category', 'eligibility', 'estimate', 'minimum_option_lifetime_seconds', 'origin', 'pricing', 'public_details', 'quote_input_fields', 'recipient_requirements', 'selection_guarantee_seconds', 'tax_exempt_us_states', 'taxable'];
    protected const TYPES = [
        'buyer_instructions' => \Flint\Model\BuyerInstructionsConfig::class,
        'eligibility' => \Flint\Model\DeliveryEligibilityExpression::class,
        'estimate' => \Flint\Model\DeliveryEstimateRule::class,
        'origin' => ['type' => ['allocated_origin_group' => \Flint\Model\DeliveryMethodOriginSelectorAllocatedOriginGroup::class, 'fixed_location' => \Flint\Model\DeliveryMethodOriginSelectorFixedLocation::class, 'pickup_location_collection' => \Flint\Model\DeliveryMethodOriginSelectorPickupLocationCollection::class]],
        'pricing' => ['type' => ['calculated' => \Flint\Model\DeliveryPricingStrategyCalculated::class, 'callback' => \Flint\Model\DeliveryPricingStrategyCallback::class, 'caller_supplied' => \Flint\Model\DeliveryPricingStrategyCallerSupplied::class, 'fixed' => \Flint\Model\DeliveryPricingStrategyFixed::class, 'rate_table' => \Flint\Model\DeliveryPricingStrategyRateTable::class, 'tiered' => \Flint\Model\DeliveryPricingStrategyTiered::class]],
        'public_details' => \Flint\Model\DeliveryMethodConfigurationPublicDetails::class,
        'recipient_requirements' => [\Flint\Model\DeliveryRecipientRequirement::class],
    ] + parent::TYPES;
}

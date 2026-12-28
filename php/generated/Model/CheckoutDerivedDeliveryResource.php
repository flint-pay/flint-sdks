<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<'address_required'|'address_incomplete'|'address_needs_review'|'country_not_served'|'outside_delivery_area'|'no_pickup_location_nearby'|'out_of_stock'|'unavailable_for_these_items'|'temporarily_unavailable'|string> $buyer_reasons Buyer-safe reasons a choice group has no available option. Groups with an available option contribute no reasons. Merchant configuration details are never included.
 * @property-read list<\Flint\Model\DeliveryQuoteChoiceGroupResource> $choice_groups Groups of order items that each choose their own delivery option. Empty until the checkout has a delivery quote.
 * @property-read string|null $delivery_quote_id ID of the checkout's current delivery quote. Omitted until the checkout has one.
 * @property-read string|null $delivery_selection_id Current delivery selection ID after reconciliation. `null` when no selection is current. Assert this value with expected_delivery_selection_id on checkout delivery writes.
 * @property-read 'complete'|'incomplete'|'degraded'|'requires_explicit_quote'|string $evaluation_status How completely Flint evaluated the candidate delivery methods.
 * @property-read string|null $expires_at RFC3339 timestamp.
 * @property-read list<\Flint\Model\DeliveryInputRequirement> $input_requirements Inputs the checkout's delivery methods need. Once the checkout has a delivery quote, these are the quote's input_requirements. Before that, they come from the methods alone and name no choice group: the fields in each method's quote_input_fields, and each recipient field a method requires.
 * @property-read list<\Flint\Model\DeliveryMerchantDiagnostic>|null $merchant_diagnostics Always present with an API key or dashboard credential.
 */
class CheckoutDerivedDeliveryResource extends \Flint\FlintObject
{
    protected const FIELDS = ['buyer_reasons', 'choice_groups', 'delivery_quote_id', 'delivery_selection_id', 'evaluation_status', 'expires_at', 'input_requirements', 'merchant_diagnostics'];
    protected const TYPES = [
        'choice_groups' => [\Flint\Model\DeliveryQuoteChoiceGroupResource::class],
        'input_requirements' => [\Flint\Model\DeliveryInputRequirement::class],
        'merchant_diagnostics' => [\Flint\Model\DeliveryMerchantDiagnostic::class],
    ] + parent::TYPES;
}

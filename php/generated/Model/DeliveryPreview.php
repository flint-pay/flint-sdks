<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\DeliveryBuyerLocationResourceAddress|\Flint\Model\DeliveryBuyerLocationResourceCoordinate|null $buyer_location Buyer location used to evaluate delivery availability and pickup proximity. Omitted when the request sent none.
 * @property-read list<\Flint\Model\DeliveryPreviewChoiceGroupResource> $choice_groups Groups of order items that each choose their own delivery option.
 * @property-read string $currency ISO 4217 currency code.
 * @property-read list<string> $delivery_method_ids Delivery methods the preview evaluated.
 * @property-read \Flint\Model\Address|null $destination_address Destination address used to evaluate shipment and local delivery options. Omitted when the request sent none.
 * @property-read string $evaluated_at Time Flint computed this preview.
 * @property-read 'complete'|'incomplete'|'degraded'|string $evaluation_status How completely Flint evaluated the candidate delivery methods.
 * @property-read string $expires_at Request a new preview after this time, because prices and availability may have changed.
 * @property-read list<\Flint\Model\DeliveryInputRequirement> $input_requirements Inputs the delivery methods need. A quote requirement, such as the destination address, is input a method needs before Flint can price it. A selection requirement is input a delivery selection needs before payment, such as a recipient field or delivery window an option requires. A method that waits on the buyer's address or store, or on an address the buyer must correct, already lists the recipient fields it requires. Those requirements name the method's choice group and have no delivery_option_ids.
 * @property-read list<\Flint\Model\CreateOrderLineItemBundle|\Flint\Model\CreateOrderLineItemCustom|\Flint\Model\CreateOrderLineItemVariant> $line_items Items the preview evaluated.
 * @property-read list<\Flint\Model\DeliveryMerchantDiagnostic>|null $merchant_diagnostics Present for merchant callers as an array, including when empty. Absent for buyer callers.
 * @property-read 'delivery_options'|string $mode The delivery question this preview answers. - `delivery_options`: Evaluates delivery methods and prices for the supplied items and buyer location.
 * @property-read string|null $pickup_location_id ID of the Location at which pickup methods were priced. Omitted when the request sent none.
 */
class DeliveryPreview extends \Flint\FlintObject
{
    protected const FIELDS = ['buyer_location', 'choice_groups', 'currency', 'delivery_method_ids', 'destination_address', 'evaluated_at', 'evaluation_status', 'expires_at', 'input_requirements', 'line_items', 'merchant_diagnostics', 'mode', 'pickup_location_id'];
    protected const TYPES = [
        'buyer_location' => ['type' => ['address' => \Flint\Model\DeliveryBuyerLocationResourceAddress::class, 'coordinate' => \Flint\Model\DeliveryBuyerLocationResourceCoordinate::class]],
        'choice_groups' => [\Flint\Model\DeliveryPreviewChoiceGroupResource::class],
        'destination_address' => \Flint\Model\Address::class,
        'input_requirements' => [\Flint\Model\DeliveryInputRequirement::class],
        'line_items' => [['type' => ['bundle' => \Flint\Model\CreateOrderLineItemBundle::class, 'custom' => \Flint\Model\CreateOrderLineItemCustom::class, 'variant' => \Flint\Model\CreateOrderLineItemVariant::class]]],
        'merchant_diagnostics' => [\Flint\Model\DeliveryMerchantDiagnostic::class],
    ] + parent::TYPES;
}

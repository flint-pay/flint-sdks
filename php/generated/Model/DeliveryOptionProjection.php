<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money Delivery charge for this option.
 * @property-read \Flint\Model\DeliveryArrivalEstimate|null $arrival_estimate Estimated arrival dates. Omitted when the method makes no timing promise.
 * @property-read \Flint\Model\BuyerInstructionsConfig $buyer_instructions The instructions field checkout collects for this option: whether it is enabled and required, and its label and placeholder.
 * @property-read 'service_fee'|'shipping'|'delivery'|'handling'|'surcharge'|string|null $charge_tax_category Flint charge tax category.
 * @property-read string|null $consumed_by_delivery_selection_id ID of the delivery selection that chose this option. Omitted until a selection does.
 * @property-read string $delivery_method_id ID of the delivery method that produced this option.
 * @property-read string|null $delivery_method_revision_id ID of the method revision this option was priced from.
 * @property-read string|null $delivery_option_id ID to send when choosing this option in a delivery selection. Omitted on delivery previews, whose options cannot be selected.
 * @property-read \Flint\Model\DeliveryPlan $delivery_plan How the option divides the items into deliveries.
 * @property-read string|null $description Buyer-visible description of the option. Omitted when the method has none.
 * @property-read int $display_position Position in which this option displays among the others. Lower values display first.
 * @property-read list<\Flint\Model\DeliveryQuoteExecutionLegResource>|null $execution_legs Where this option's items leave from, one leg per origin Location. Under method_origin routing each method uses its own origin, so a pickup option leaves from the chosen store while a shipment option can leave from a warehouse. Selecting the option makes these legs the selection's execution legs.
 * @property-read string|null $expires_at Last moment a delivery selection can choose this option: the quote's expires_at, or earlier when the rate the merchant's callback or server returned expires first. Afterward the option is left out of the quote's options and selecting it requires a new quote. Omitted on delivery previews, whose options can't be selected.
 * @property-read \Flint\Model\DeliveryLocalDeliveryDetails|null $local_delivery Local delivery details. Set only when `type` is `local_delivery`.
 * @property-read string $name Buyer-visible name of the option.
 * @property-read list<\Flint\Model\DeliveryWindowResource>|null $offered_windows Delivery windows the buyer can choose from. Omitted when `window_selection` is `none`.
 * @property-read \Flint\Model\DeliveryPickupDetails|null $pickup Pickup details. Set only when `type` is `pickup`.
 * @property-read list<\Flint\Model\DeliveryRecipientRequirement>|null $recipient_requirements Recipient fields this option asks for. A selection can leave out required fields, but payment needs them.
 * @property-read bool $recommended Whether Flint recommends this option over the others in the group, based on the methods' `recommendation_priority`.
 * @property-read \Flint\Model\DeliveryShipmentDetails|null $shipment Shipment details. Set only when `type` is `shipment`.
 * @property-read bool $taxable Whether tax applies to the delivery charge.
 * @property-read string|null $timezone IANA timezone for displaying window_start_at, window_end_at, and any offered windows.
 * @property-read 'shipment'|'pickup'|'local_delivery'|string $type Delivery type of this option.
 * @property-read string|null $window_end_at End of the delivery window for this option. Omitted when the option has no single window; see offered_windows.
 * @property-read 'uniform'|'varies'|string|null $window_pricing Whether the offered windows cost the same.
 * @property-read 'none'|'offered'|string $window_selection Whether the buyer chooses a delivery window.
 * @property-read string|null $window_start_at Start of the delivery window for this option. Omitted when the option has no single window; see offered_windows.
 */
class DeliveryOptionProjection extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'arrival_estimate', 'buyer_instructions', 'charge_tax_category', 'consumed_by_delivery_selection_id', 'delivery_method_id', 'delivery_method_revision_id', 'delivery_option_id', 'delivery_plan', 'description', 'display_position', 'execution_legs', 'expires_at', 'local_delivery', 'name', 'offered_windows', 'pickup', 'recipient_requirements', 'recommended', 'shipment', 'taxable', 'timezone', 'type', 'window_end_at', 'window_pricing', 'window_selection', 'window_start_at'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'arrival_estimate' => \Flint\Model\DeliveryArrivalEstimate::class,
        'buyer_instructions' => \Flint\Model\BuyerInstructionsConfig::class,
        'delivery_plan' => \Flint\Model\DeliveryPlan::class,
        'execution_legs' => [\Flint\Model\DeliveryQuoteExecutionLegResource::class],
        'local_delivery' => \Flint\Model\DeliveryLocalDeliveryDetails::class,
        'offered_windows' => [\Flint\Model\DeliveryWindowResource::class],
        'pickup' => \Flint\Model\DeliveryPickupDetails::class,
        'recipient_requirements' => [\Flint\Model\DeliveryRecipientRequirement::class],
        'shipment' => \Flint\Model\DeliveryShipmentDetails::class,
    ] + parent::TYPES;
}

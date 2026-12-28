<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\Money $amount_money Delivery price before discounts and tax.
 * @property-read string $delivery_choice_group_id ID of the quote choice group these items belong to.
 * @property-read string $delivery_method_id ID of the delivery method providing this choice.
 * @property-read string $delivery_option_id ID of the option chosen from the quote.
 * @property-read \Flint\Model\DeliveryPlan $delivery_plan Whether this choice delivers the items together or in separate shipments.
 * @property-read string|null $delivery_window_id ID of the chosen offered window. Omitted when no offered window was chosen.
 * @property-read string|null $description Buyer-facing description captured from the chosen method. Omitted when the method had none.
 * @property-read \Flint\Model\Money|null $discount_money Always present with an API key or dashboard credential.
 * @property-read \Flint\Model\DeliverySelectionInstructionsInput|null $input Window choice and buyer instructions stored with this selection. Omitted when neither was supplied.
 * @property-read \Flint\Model\DeliveryLocalDeliveryDetails|null $local_delivery Local delivery service details, present for local_delivery choices.
 * @property-read string|null $merchant_reference Reference supplied by the merchant's rate service for this option. Omitted when none was supplied.
 * @property-read string $name Buyer-facing name captured from the chosen method.
 * @property-read string|null $order_charge_id Always present with an API key or dashboard credential. Null when the choice has no order charge.
 * @property-read string $order_id ID of the order this delivery choice belongs to, including the parent of order_charge_id when a charge applies.
 * @property-read \Flint\Model\DeliveryPickupDetails|null $pickup Pickup Location and collection details, present for pickup choices.
 * @property-read \Flint\Model\DeliveryShipmentDetails|null $shipment Shipping service details, present for shipment choices.
 * @property-read string $stable_key Key identifying the same items and allowed delivery types across quotes.
 * @property-read \Flint\Model\Money|null $tax_money Always present with an API key or dashboard credential.
 * @property-read string|null $timezone IANA timezone for displaying window_start_at and window_end_at.
 * @property-read \Flint\Model\Money $total_money Delivery price after discounts and tax.
 * @property-read 'shipment'|'pickup'|'local_delivery'|string $type How this choice delivers the items.
 * @property-read string|null $window_end_at RFC3339 timestamp.
 * @property-read string|null $window_start_at RFC3339 timestamp.
 */
class DeliverySelectionChoiceResource extends \Flint\FlintObject
{
    protected const FIELDS = ['amount_money', 'delivery_choice_group_id', 'delivery_method_id', 'delivery_option_id', 'delivery_plan', 'delivery_window_id', 'description', 'discount_money', 'input', 'local_delivery', 'merchant_reference', 'name', 'order_charge_id', 'order_id', 'pickup', 'shipment', 'stable_key', 'tax_money', 'timezone', 'total_money', 'type', 'window_end_at', 'window_start_at'];
    protected const TYPES = [
        'amount_money' => \Flint\Model\Money::class,
        'delivery_plan' => \Flint\Model\DeliveryPlan::class,
        'discount_money' => \Flint\Model\Money::class,
        'input' => \Flint\Model\DeliverySelectionInstructionsInput::class,
        'local_delivery' => \Flint\Model\DeliveryLocalDeliveryDetails::class,
        'pickup' => \Flint\Model\DeliveryPickupDetails::class,
        'shipment' => \Flint\Model\DeliveryShipmentDetails::class,
        'tax_money' => \Flint\Model\Money::class,
        'total_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

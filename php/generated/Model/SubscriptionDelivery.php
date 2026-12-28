<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\SubscriptionAddressVerification|null $address_verification Address verification result stored for the destination. Omitted when none is stored.
 * @property-read \Flint\Model\SubscriptionDeliveryMethodSummary|null $delivery_method Summary of the saved delivery method.
 * @property-read string $delivery_method_id ID of the delivery method for future deliveries. Flint prices it again for each renewal.
 * @property-read int $delivery_version Version of the subscription's saved delivery preference.
 * @property-read \Flint\Model\SubscriptionDeliveryDestination $destination Where future deliveries go.
 * @property-read \Flint\Model\DeliveryRecipientResource|null $recipient Who receives the deliveries. Omitted when no recipient was saved.
 * @property-read \Flint\Model\Money|null $shipping_money Delivery price for one delivery with the saved method and destination. Omitted when Flint can't price the method now. For a quoted method, the most recently paid shipping amount replaces it once one exists.
 * @property-read 'shipment'|'local_delivery'|string $type How the method delivers the items.
 * @property-read string $updated_at RFC3339 timestamp.
 * @property-read 'buyer'|'merchant'|'migration'|string|null $updated_by Who last changed the delivery preference. Omitted until the preference changes after creation. Pairs with updated_at.
 */
class SubscriptionDelivery extends \Flint\FlintObject
{
    protected const FIELDS = ['address_verification', 'delivery_method', 'delivery_method_id', 'delivery_version', 'destination', 'recipient', 'shipping_money', 'type', 'updated_at', 'updated_by'];
    protected const TYPES = [
        'address_verification' => \Flint\Model\SubscriptionAddressVerification::class,
        'delivery_method' => \Flint\Model\SubscriptionDeliveryMethodSummary::class,
        'destination' => \Flint\Model\SubscriptionDeliveryDestination::class,
        'recipient' => \Flint\Model\DeliveryRecipientResource::class,
        'shipping_money' => \Flint\Model\Money::class,
    ] + parent::TYPES;
}

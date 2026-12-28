<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read \Flint\Model\SubscriptionAddressVerification|null $address_verification How far verification of the destination address got. Omitted when no verification state applies.
 * @property-read string|null $currency ISO 4217 currency code.
 * @property-read list<\Flint\Model\SubscriptionDeliveryOption> $delivery_methods Delivery methods available for the proposed destination.
 * @property-read \Flint\Model\Address|null $destination_address The destination address the delivery methods were evaluated for: the address you sent, or the saved customer address you chose.
 * @property-read 'delivery_options'|string $mode Always delivery_options for buyer previews.
 * @property-read list<string> $shipping_countries Sorted ISO 3166-1 alpha-2 countries potentially served by this subscription's shipping methods, based on their delivery configuration and shipping zones. Restrict a country selector with this list only when shipping_countries_complete is true. Empty when no shipping coverage is available. Other address, cart, customer and rate checks still apply.
 * @property-read bool $shipping_countries_complete Whether shipping_countries is safe to use as a country restriction. False when a radius without an explicit country boundary may serve addresses across a border; clients must not restrict the country selector in that case. Other address, cart, customer and rate checks still apply when true.
 * @property-read string|null $subscription_id ID of the subscription the delivery methods were listed for.
 */
class BuyerSubscriptionPreview extends \Flint\FlintObject
{
    protected const FIELDS = ['address_verification', 'currency', 'delivery_methods', 'destination_address', 'mode', 'shipping_countries', 'shipping_countries_complete', 'subscription_id'];
    protected const TYPES = [
        'address_verification' => \Flint\Model\SubscriptionAddressVerification::class,
        'delivery_methods' => [\Flint\Model\SubscriptionDeliveryOption::class],
        'destination_address' => \Flint\Model\Address::class,
    ] + parent::TYPES;
}

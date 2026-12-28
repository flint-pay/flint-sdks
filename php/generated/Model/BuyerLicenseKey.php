<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read int|null $activation_limit Maximum active installations. Null when activations are unlimited.
 * @property-read int $active_activation_count Number of currently active installations.
 * @property-read string|null $bundle_component_id ID of the component in the order line's bundle_components that this key was issued for. Null when the key belongs to a non-bundle order line or a subscription line.
 * @property-read list<\Flint\Model\BuyerAction> $buyer_actions Whether the buyer can resend the license key email. The resend request checks cooldown and deliverability.
 * @property-read string $created_at When the license key was issued.
 * @property-read string|null $customer_id The current customer of the owning order or subscription. Null when the order has no linked customer.
 * @property-read string|null $expires_at When the key expires. Null when no expiry is set.
 * @property-read string|null $key The full assigned key. Present only on list responses where Flint verified access to the key.
 * @property-read string|null $key_last4 Last four characters of the assigned key. Null when the key is awaiting assignment.
 * @property-read string $license_key_id Unique license key ID with the lk_ prefix.
 * @property-read string|null $order_id The owning order or the order that started the subscription. Null when a subscription has no starting order.
 * @property-read string|null $order_line_item_id The owning order line. Null when the key belongs to a subscription line.
 * @property-read string $product_id The product ID. For a bundle key, this identifies the component's product.
 * @property-read 'generated'|'pool'|string $source How the key was supplied.
 * @property-read 'pending'|'active'|'disabled'|'expired'|string $status Whether the key is usable. Expiry takes effect at expires_at.
 * @property-read string|null $subscription_id The owning subscription. Null when the key belongs to an order line.
 * @property-read string|null $subscription_line_item_id The owning subscription line. Null when the key belongs to an order line.
 * @property-read int $unit_ordinal The key's position on the owning line, starting at 1. For a bundle line, keys are numbered in bundle_components order. Use bundle_component_id to identify the component.
 * @property-read string $updated_at When the license key version last changed.
 * @property-read string $variant_id The product variant ID. For a bundle key, this identifies the component's variant.
 * @property-read int $version Persisted version of this resource's owned state. Expanded resources and external observations can change independently.
 */
class BuyerLicenseKey extends \Flint\FlintObject
{
    protected const FIELDS = ['activation_limit', 'active_activation_count', 'bundle_component_id', 'buyer_actions', 'created_at', 'customer_id', 'expires_at', 'key', 'key_last4', 'license_key_id', 'order_id', 'order_line_item_id', 'product_id', 'source', 'status', 'subscription_id', 'subscription_line_item_id', 'unit_ordinal', 'updated_at', 'variant_id', 'version'];
    protected const TYPES = [
        'buyer_actions' => [\Flint\Model\BuyerAction::class],
    ] + parent::TYPES;
}

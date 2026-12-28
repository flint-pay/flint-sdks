<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read list<\Flint\Model\BuyerAction> $buyer_actions Whether the buyer can release this activation.
 * @property-read string $created_at When the activation was created.
 * @property-read string|null $last_validated_at When the activation was last checked, updated at most once an hour. Null when the activation has never been checked.
 * @property-read string $license_key_activation_id The activation ID.
 * @property-read string $license_key_id The activated license key ID.
 * @property-read string|null $name The name supplied by the app. Null when erased.
 * @property-read string $product_id The product this installation can use.
 * @property-read string|null $released_at When the activation was released. Null when it is active.
 * @property-read 'active'|'released'|string $status The activation state.
 * @property-read string $variant_id The variant this installation can use.
 */
class BuyerLicenseKeyActivation extends \Flint\FlintObject
{
    protected const FIELDS = ['buyer_actions', 'created_at', 'last_validated_at', 'license_key_activation_id', 'license_key_id', 'name', 'product_id', 'released_at', 'status', 'variant_id'];
    protected const TYPES = [
        'buyer_actions' => [\Flint\Model\BuyerAction::class],
    ] + parent::TYPES;
}

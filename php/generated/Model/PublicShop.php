<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $currency Shop currency. Null when the shop has no listings. Uses ISO 4217 currency codes.
 * @property-read string|null $description Shop description.
 * @property-read \Flint\Model\Image|null $image Shop cover image.
 * @property-read string|null $inactive_message Message shown when the shop is closed.
 * @property-read string $name Shop name.
 * @property-read string $shop_id Shop ID.
 * @property-read 'active'|'inactive'|'archived'|string $status Shop status.
 * @property-read string $url Hosted shop URL.
 * @property-read int $version Shop version.
 */
class PublicShop extends \Flint\FlintObject
{
    protected const FIELDS = ['currency', 'description', 'image', 'inactive_message', 'name', 'shop_id', 'status', 'url', 'version'];
    protected const TYPES = [
        'image' => \Flint\Model\Image::class,
    ] + parent::TYPES;
}

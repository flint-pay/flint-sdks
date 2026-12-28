<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $alt Alternative text describing the image for accessibility.
 * @property-read int $height Image height in pixels, when known.
 * @property-read string $url URL of the image.
 * @property-read int $width Image width in pixels, when known.
 */
class Image extends \Flint\FlintObject
{
    protected const FIELDS = ['alt', 'height', 'url', 'width'];
}

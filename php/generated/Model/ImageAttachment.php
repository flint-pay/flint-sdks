<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $alt Alternative text describing the image for accessibility.
 * @property-read string|null $file_id Identifier of the file attached as this image.
 * @property-read int $height Image height in pixels, when known.
 * @property-read string|null $source_reference Caller-owned reference identifying this attachment within its gallery.
 * @property-read string $url URL of the image.
 * @property-read int $width Image width in pixels, when known.
 */
class ImageAttachment extends \Flint\FlintObject
{
    protected const FIELDS = ['alt', 'file_id', 'height', 'source_reference', 'url', 'width'];
}

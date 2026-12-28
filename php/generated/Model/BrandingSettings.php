<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $accent_color A hex color in the form #RRGGBB, such as #1A73E8.
 * @property-read string|null $background_color A hex color in the form #RRGGBB, such as #1A73E8.
 * @property-read int|null $corner_radius Corner radius in pixels, from 0 to 32. 0 is a square corner.
 * @property-read 'instrument_sans'|'system_sans'|'system_serif'|'monospace'|string|null $font_family Typeface of hosted checkout and buyer pages. Without one, Flint uses `instrument_sans`.
 * @property-read 'icon_and_name'|'logo'|string|null $header_style How hosted checkout, payment links, and shops show the merchant in the header. Stored settings omit it when unset. Effective settings default to icon_and_name.
 * @property-read string|null $primary_color A hex color in the form #RRGGBB, such as #1A73E8.
 * @property-read string|null $text_color A hex color in the form #RRGGBB, such as #1A73E8.
 */
class BrandingSettings extends \Flint\FlintObject
{
    protected const FIELDS = ['accent_color', 'background_color', 'corner_radius', 'font_family', 'header_style', 'primary_color', 'text_color'];
}

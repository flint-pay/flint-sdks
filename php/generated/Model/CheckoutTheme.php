<?php

// Generated from Flint's OpenAPI export. Do not edit.

declare(strict_types=1);

namespace Flint\Model;

/**
 * @property-read string|null $accent_color Accent color, from the session or link theme, or from branding settings.
 * @property-read string|null $background_color Page background color from branding settings, as a six-digit hex value such as `#ffffff`.
 * @property-read int|null $corner_radius Corner radius in pixels from branding settings, from 0 to 32. 0 is a square corner.
 * @property-read 'instrument_sans'|'system_sans'|'system_serif'|'monospace'|string|null $font_family Font family from branding settings. New values may be added.
 * @property-read 'icon_and_name'|'logo'|string|null $header_style Header style from branding settings. Returned on checkout sessions and public payment links and shops. Omitted for icon_and_name. A checkout session keeps the style it took at creation. Public payment links and shops use the current setting.
 * @property-read string|null $primary_color Primary color, from the session or link theme, or from branding settings.
 * @property-read string|null $text_color Text color from branding settings, as a six-digit hex value.
 * @property-read string|null $title Title shown in place of the merchant's business name.
 */
class CheckoutTheme extends \Flint\FlintObject
{
    protected const FIELDS = ['accent_color', 'background_color', 'corner_radius', 'font_family', 'header_style', 'primary_color', 'text_color', 'title'];
}

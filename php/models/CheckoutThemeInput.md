[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## CheckoutThemeInput

Presentation settings for a hosted buyer page, drawn from the merchant's branding and any overrides for that page.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `accent_color` | Optional | string | Accent color, from the session or link theme, or from branding settings. maxLength: `50`. |
| `background_color` | Optional | string | Page background color from branding settings, as a six-digit hex value such as `#ffffff`. pattern: `^#[0-9a-fA-F]{6}$`. |
| `corner_radius` | Optional | integer | Corner radius in pixels from branding settings, from 0 to 32. 0 is a square corner. Format: `int32`. minimum: `0`. maximum: `32`. |
| `font_family` | Optional | string | Font family from branding settings. New values may be added. Values: `"instrument_sans"`, `"system_sans"`, `"system_serif"`, `"monospace"`. |
| `header_style` | Optional | string | Header style from branding settings. Returned on checkout sessions and public payment links and shops. Omitted for icon_and_name. A checkout session keeps the style it took at creation. Public payment links and shops use the current setting. Values: `"icon_and_name"`, `"logo"`. |
| `primary_color` | Optional | string | Primary color, from the session or link theme, or from branding settings. maxLength: `50`. |
| `text_color` | Optional | string | Text color from branding settings, as a six-digit hex value. pattern: `^#[0-9a-fA-F]{6}$`. |
| `title` | Optional | string | Title shown in place of the merchant's business name. maxLength: `255`. |


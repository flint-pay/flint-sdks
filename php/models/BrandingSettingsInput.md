[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BrandingSettingsInput

A merchant's branding settings. Checkout uses them as its default theme.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `accent_color` | Optional | string | A hex color in the form #RRGGBB, such as #1A73E8. |
| `background_color` | Optional | string | A hex color in the form #RRGGBB, such as #1A73E8. |
| `corner_radius` | Optional | integer | Corner radius in pixels, from 0 to 32. 0 is a square corner. Format: `int32`. |
| `font_family` | Optional | string | Typeface of hosted checkout and buyer pages. Without one, Flint uses `instrument_sans`. Values: `"instrument_sans"`, `"system_sans"`, `"system_serif"`, `"monospace"`. |
| `header_style` | Optional | string | How hosted checkout, payment links, and shops show the merchant in the header. Stored settings omit it when unset. Effective settings default to icon_and_name. Values: `"icon_and_name"`, `"logo"`. |
| `primary_color` | Optional | string | A hex color in the form #RRGGBB, such as #1A73E8. |
| `text_color` | Optional | string | A hex color in the form #RRGGBB, such as #1A73E8. |


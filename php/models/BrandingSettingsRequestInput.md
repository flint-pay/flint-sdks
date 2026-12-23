[Model index](../MODELS.md) · [Runtime guide](../RUNTIME.md)

## BrandingSettingsRequestInput

Patch object: fields you send are applied, fields you omit are unchanged. Send null for a color, `font_family`, or `header_style` to clear it.

Request input.

| Field | Presence | Type | Description |
| --- | --- | --- | --- |
| `accent_color` | Optional | string or null | A hex color in the form #RRGGBB, such as #1A73E8. Send null to clear it. minLength: `1`. pattern: `^#[0-9a-fA-F]{6}$`. |
| `background_color` | Optional | string or null | A hex color in the form #RRGGBB, such as #1A73E8. Send null to clear it. minLength: `1`. pattern: `^#[0-9a-fA-F]{6}$`. |
| `corner_radius` | Optional | integer | Corner radius in pixels, from 0 to 32. 0 is a square corner. Format: `int32`. minimum: `0`. maximum: `32`. |
| `font_family` | Optional | string or null | Typeface of hosted checkout and buyer pages. Without one, Flint uses `instrument_sans`. Send null to clear it. Values: `"instrument_sans"`, `"system_sans"`, `"system_serif"`, `"monospace"`, `null`. |
| `header_style` | Optional | string or null | How hosted checkout, payment links, and shops show the merchant in the header. Send null to clear it. Values: `"icon_and_name"`, `"logo"`, `null`. |
| `primary_color` | Optional | string or null | A hex color in the form #RRGGBB, such as #1A73E8. Send null to clear it. minLength: `1`. pattern: `^#[0-9a-fA-F]{6}$`. |
| `text_color` | Optional | string or null | A hex color in the form #RRGGBB, such as #1A73E8. Send null to clear it. minLength: `1`. pattern: `^#[0-9a-fA-F]{6}$`. |


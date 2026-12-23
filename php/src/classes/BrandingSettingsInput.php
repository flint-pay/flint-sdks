<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $accent_color
 * @property-read string $background_color
 * @property-read int $corner_radius
 * @property-read string $font_family
 * @property-read string $header_style
 * @property-read string $primary_color
 * @property-read string $text_color
 * Presence-aware input; omitted fields throw when accessed. */
final class BrandingSettingsInput extends Model {
    /** @param array{'accent_color'?: string, 'background_color'?: string, 'corner_radius'?: int, 'font_family'?: string, 'header_style'?: string, 'primary_color'?: string, 'text_color'?: string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('BrandingSettingsInput')); }
    /** A hex color in the form #RRGGBB, such as #1A73E8.
     * @return string
     * @throws SdkError When accent_color is omitted; use hasAccentColor() or valueOrDefault().
     */
    public function getAccentColor(): string { return $this->get('accent_color'); }
    public function hasAccentColor(): bool { return $this->has('accent_color'); }
    /** A hex color in the form #RRGGBB, such as #1A73E8.
     * @return string
     * @throws SdkError When background_color is omitted; use hasBackgroundColor() or valueOrDefault().
     */
    public function getBackgroundColor(): string { return $this->get('background_color'); }
    public function hasBackgroundColor(): bool { return $this->has('background_color'); }
    /** Corner radius in pixels, from 0 to 32. 0 is a square corner. Format: int32.
     * @return int
     * @throws SdkError When corner_radius is omitted; use hasCornerRadius() or valueOrDefault().
     */
    public function getCornerRadius(): int { return $this->get('corner_radius'); }
    public function hasCornerRadius(): bool { return $this->has('corner_radius'); }
    /** Typeface of hosted checkout and buyer pages. Without one, Flint uses `instrument_sans`. Value enum: "instrument_sans", "system_sans", "system_serif", "monospace".
     * @return string
     * @throws SdkError When font_family is omitted; use hasFontFamily() or valueOrDefault().
     */
    public function getFontFamily(): string { return $this->get('font_family'); }
    public function hasFontFamily(): bool { return $this->has('font_family'); }
    /** How hosted checkout, payment links, and shops show the merchant in the header. Stored settings omit it when unset. Effective settings default to icon_and_name. Value enum: "icon_and_name", "logo".
     * @return string
     * @throws SdkError When header_style is omitted; use hasHeaderStyle() or valueOrDefault().
     */
    public function getHeaderStyle(): string { return $this->get('header_style'); }
    public function hasHeaderStyle(): bool { return $this->has('header_style'); }
    /** A hex color in the form #RRGGBB, such as #1A73E8.
     * @return string
     * @throws SdkError When primary_color is omitted; use hasPrimaryColor() or valueOrDefault().
     */
    public function getPrimaryColor(): string { return $this->get('primary_color'); }
    public function hasPrimaryColor(): bool { return $this->has('primary_color'); }
    /** A hex color in the form #RRGGBB, such as #1A73E8.
     * @return string
     * @throws SdkError When text_color is omitted; use hasTextColor() or valueOrDefault().
     */
    public function getTextColor(): string { return $this->get('text_color'); }
    public function hasTextColor(): bool { return $this->has('text_color'); }
}

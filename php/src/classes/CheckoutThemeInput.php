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
 * @property-read string $title
 * Presence-aware input; omitted fields throw when accessed. */
final class CheckoutThemeInput extends Model {
    /** @param array{'accent_color'?: string, 'background_color'?: string, 'corner_radius'?: int, 'font_family'?: string, 'header_style'?: string, 'primary_color'?: string, 'text_color'?: string, 'title'?: string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CheckoutThemeInput')); }
    /** Accent color, from the session or link theme, or from branding settings. maxLength: 50.
     * @return string
     * @throws SdkError When accent_color is omitted; use hasAccentColor() or valueOrDefault().
     */
    public function getAccentColor(): string { return $this->get('accent_color'); }
    public function hasAccentColor(): bool { return $this->has('accent_color'); }
    /** Page background color from branding settings, as a six-digit hex value such as `#ffffff`. pattern: ^#[0-9a-fA-F]{6}$.
     * @return string
     * @throws SdkError When background_color is omitted; use hasBackgroundColor() or valueOrDefault().
     */
    public function getBackgroundColor(): string { return $this->get('background_color'); }
    public function hasBackgroundColor(): bool { return $this->has('background_color'); }
    /** Corner radius in pixels from branding settings, from 0 to 32. 0 is a square corner. Format: int32. minimum: 0. maximum: 32.
     * @return int
     * @throws SdkError When corner_radius is omitted; use hasCornerRadius() or valueOrDefault().
     */
    public function getCornerRadius(): int { return $this->get('corner_radius'); }
    public function hasCornerRadius(): bool { return $this->has('corner_radius'); }
    /** Font family from branding settings. New values may be added. Value enum: "instrument_sans", "system_sans", "system_serif", "monospace".
     * @return string
     * @throws SdkError When font_family is omitted; use hasFontFamily() or valueOrDefault().
     */
    public function getFontFamily(): string { return $this->get('font_family'); }
    public function hasFontFamily(): bool { return $this->has('font_family'); }
    /** Header style from branding settings. Returned on checkout sessions and public payment links and shops. Omitted for icon_and_name. A checkout session keeps the style it took at creation. Public payment links and shops use the current setting. Value enum: "icon_and_name", "logo".
     * @return string
     * @throws SdkError When header_style is omitted; use hasHeaderStyle() or valueOrDefault().
     */
    public function getHeaderStyle(): string { return $this->get('header_style'); }
    public function hasHeaderStyle(): bool { return $this->has('header_style'); }
    /** Primary color, from the session or link theme, or from branding settings. maxLength: 50.
     * @return string
     * @throws SdkError When primary_color is omitted; use hasPrimaryColor() or valueOrDefault().
     */
    public function getPrimaryColor(): string { return $this->get('primary_color'); }
    public function hasPrimaryColor(): bool { return $this->has('primary_color'); }
    /** Text color from branding settings, as a six-digit hex value. pattern: ^#[0-9a-fA-F]{6}$.
     * @return string
     * @throws SdkError When text_color is omitted; use hasTextColor() or valueOrDefault().
     */
    public function getTextColor(): string { return $this->get('text_color'); }
    public function hasTextColor(): bool { return $this->has('text_color'); }
    /** Title shown in place of the merchant's business name. maxLength: 255.
     * @return string
     * @throws SdkError When title is omitted; use hasTitle() or valueOrDefault().
     */
    public function getTitle(): string { return $this->get('title'); }
    public function hasTitle(): bool { return $this->has('title'); }
}

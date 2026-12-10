<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $accent_color
 * @property-read string $primary_color
 * @property-read string $title
 * Presence-aware input; omitted fields throw when accessed. */
final class PaymentLinkThemeConfigInput extends Model {
    /** @param array{'accent_color'?: string, 'primary_color'?: string, 'title'?: string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('PaymentLinkThemeConfigInput')); }
    /** Accent color of the checkout, such as #1A73E8. minLength: 1. maxLength: 50.
     * @return string
     * @throws SdkError When accent_color is omitted; use hasAccentColor() or valueOrDefault().
     */
    public function getAccentColor(): string { return $this->get('accent_color'); }
    public function hasAccentColor(): bool { return $this->has('accent_color'); }
    /** Primary color of the checkout, such as #1A73E8. minLength: 1. maxLength: 50.
     * @return string
     * @throws SdkError When primary_color is omitted; use hasPrimaryColor() or valueOrDefault().
     */
    public function getPrimaryColor(): string { return $this->get('primary_color'); }
    public function hasPrimaryColor(): bool { return $this->has('primary_color'); }
    /** Title shown in place of the merchant’s business name. Use one line without line breaks, tabs, invisible control characters, links, phone numbers, email addresses, an @ sign, or angle brackets. Choose a name distinct from Flint Pay and its teams, including look-alike spellings. minLength: 1. maxLength: 255.
     * @return string
     * @throws SdkError When title is omitted; use hasTitle() or valueOrDefault().
     */
    public function getTitle(): string { return $this->get('title'); }
    public function hasTitle(): bool { return $this->has('title'); }
}

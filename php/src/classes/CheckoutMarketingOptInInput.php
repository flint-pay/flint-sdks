<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $consent_text
 * @property-read bool $enabled
 * Presence-aware input; omitted fields throw when accessed. */
final class CheckoutMarketingOptInInput extends Model {
    /** @param array{'consent_text'?: string, 'enabled'?: bool}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CheckoutMarketingOptInInput')); }
    /** The exact text shown beside the checkbox and recorded with the consent. When omitted for an enabled checkbox, Flint resolves default text using the merchant’s public name when the session starts. minLength: 1. maxLength: 500.
     * @return string
     * @throws SdkError When consent_text is omitted; use hasConsentText() or valueOrDefault().
     */
    public function getConsentText(): string { return $this->get('consent_text'); }
    public function hasConsentText(): bool { return $this->has('consent_text'); }
    /** Show the checkbox, initially unchecked. Default: false.
     * @return bool
     * @throws SdkError When enabled is omitted; use hasEnabled() or valueOrDefault().
     */
    public function getEnabled(): bool { return $this->get('enabled'); }
    public function hasEnabled(): bool { return $this->has('enabled'); }
}

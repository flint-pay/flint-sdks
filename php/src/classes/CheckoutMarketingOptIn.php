<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?string $consent_text
 * @property-read ?bool $enabled
 * Presence-aware response; omitted optional fields return null. */
final class CheckoutMarketingOptIn extends Model {
    /** @param array{'consent_text'?: string, 'enabled'?: bool, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CheckoutMarketingOptIn')); }
    /** The exact text shown beside the checkbox and recorded with the consent. When omitted for an enabled checkbox, Flint resolves default text using the merchant’s public name when the session starts. minLength: 1. maxLength: 500.
     * @return ?string
     */
    public function getConsentText(): ?string { return $this->get('consent_text'); }
    public function hasConsentText(): bool { return $this->has('consent_text'); }
    /** Show the checkbox, initially unchecked. Default: false.
     * @return ?bool
     */
    public function getEnabled(): ?bool { return $this->get('enabled'); }
    public function hasEnabled(): bool { return $this->has('enabled'); }
}

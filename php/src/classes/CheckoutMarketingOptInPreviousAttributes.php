<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $consent_text
 * @property-read bool|null $enabled
 * Presence-aware response; omitted optional fields return null. */
final class CheckoutMarketingOptInPreviousAttributes extends Model {
    /** @param array{'consent_text'?: mixed, 'enabled'?: mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CheckoutMarketingOptInPreviousAttributes')); }
    /** The exact text shown beside the checkbox and recorded with the consent. When omitted for an enabled checkbox, Flint resolves default text using the merchant’s public name when the session starts. anyOf[1] (Value): string. The exact text shown beside the checkbox and recorded with the consent. When omitted for an enabled checkbox, Flint resolves default text using the merchant’s public name when the session starts. minLength: 1. maxLength: 500. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getConsentText(): string|null { return $this->get('consent_text'); }
    public function hasConsentText(): bool { return $this->has('consent_text'); }
    /** Show the checkbox, initially unchecked. anyOf[1] (Value): boolean. Show the checkbox, initially unchecked. Default: false. anyOf[2] (Value): null.
     * @return bool|null
     */
    public function getEnabled(): bool|null { return $this->get('enabled'); }
    public function hasEnabled(): bool { return $this->has('enabled'); }
}

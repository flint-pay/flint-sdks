<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string|null $consent_text
 * @property-read bool|null $enabled
 * Presence-aware input; omitted fields throw when accessed. */
final class CheckoutMarketingOptInPreviousAttributesInput extends Model {
    /** @param array{'consent_text'?: string|null, 'enabled'?: bool|null, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CheckoutMarketingOptInPreviousAttributesInput')); }
    /** The exact text shown beside the checkbox and recorded with the consent. When omitted for an enabled checkbox, Flint resolves default text using the merchant’s public name when the session starts. anyOf[1] (Value): string. The exact text shown beside the checkbox and recorded with the consent. When omitted for an enabled checkbox, Flint resolves default text using the merchant’s public name when the session starts. minLength: 1. maxLength: 500. anyOf[2] (Value): null.
     * @return string|null
     * @throws SdkError When consent_text is omitted; use hasConsentText() or valueOrDefault().
     */
    public function getConsentText(): mixed { return $this->get('consent_text'); }
    public function hasConsentText(): bool { return $this->has('consent_text'); }
    /** Show the checkbox, initially unchecked. anyOf[1] (Value): boolean. Show the checkbox, initially unchecked. Default: false. anyOf[2] (Value): null.
     * @return bool|null
     * @throws SdkError When enabled is omitted; use hasEnabled() or valueOrDefault().
     */
    public function getEnabled(): mixed { return $this->get('enabled'); }
    public function hasEnabled(): bool { return $this->has('enabled'); }
}

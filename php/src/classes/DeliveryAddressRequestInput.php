<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $city
 * @property-read string $country
 * @property-read string $line1
 * @property-read string $line2
 * @property-read string $postal_code
 * @property-read string $state
 * Presence-aware input; omitted fields throw when accessed. */
final class DeliveryAddressRequestInput extends Model {
    /** @param array{'city'?: string, 'country'?: string, 'line1'?: string, 'line2'?: string, 'postal_code'?: string, 'state'?: string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('DeliveryAddressRequestInput')); }
    /** Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. minLength: 1. maxLength: 100.
     * @return string
     * @throws SdkError When city is omitted; use hasCity() or valueOrDefault().
     */
    public function getCity(): string { return $this->get('city'); }
    public function hasCity(): bool { return $this->has('city'); }
    /** ISO 3166-1 alpha-2 country code. minLength: 2. maxLength: 2. pattern: ^[A-Z]{2}$. Example: "US".
     * @return string
     * @throws SdkError When country is omitted; use hasCountry() or valueOrDefault().
     */
    public function getCountry(): string { return $this->get('country'); }
    public function hasCountry(): bool { return $this->has('country'); }
    /** Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. minLength: 1. maxLength: 255.
     * @return string
     * @throws SdkError When line1 is omitted; use hasLine1() or valueOrDefault().
     */
    public function getLine1(): string { return $this->get('line1'); }
    public function hasLine1(): bool { return $this->has('line1'); }
    /** Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. minLength: 1. maxLength: 255.
     * @return string
     * @throws SdkError When line2 is omitted; use hasLine2() or valueOrDefault().
     */
    public function getLine2(): string { return $this->get('line2'); }
    public function hasLine2(): bool { return $this->has('line2'); }
    /** Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. minLength: 1. maxLength: 20.
     * @return string
     * @throws SdkError When postal_code is omitted; use hasPostalCode() or valueOrDefault().
     */
    public function getPostalCode(): string { return $this->get('postal_code'); }
    public function hasPostalCode(): bool { return $this->has('postal_code'); }
    /** State, province, or region. Use one line without line breaks, control characters, or Unicode bidirectional embedding, override, or isolate characters. State conditions read it as a subdivision of the address's country: send its code with or without the country prefix, such as NY or US-NY. In the US and Canada, the English name, such as New York, also matches. US addresses also accept the USPS military codes AA, AE, and AP. If the address country is listed by a state condition but state names no subdivision of that country, the condition cannot be decided: the method or rate is left out as cannot_calculate (invalid_buyer_input). minLength: 1. maxLength: 100.
     * @return string
     * @throws SdkError When state is omitted; use hasState() or valueOrDefault().
     */
    public function getState(): string { return $this->get('state'); }
    public function hasState(): bool { return $this->has('state'); }
}

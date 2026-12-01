<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $code
 * @property-read bool $include_inactive
 * Presence-aware input; omitted fields throw when accessed. */
final class LookupGiftCardRequestInput extends Model {
    /** @param array{'code': string, 'include_inactive'?: bool}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('LookupGiftCardRequestInput')); }
    /** The gift card's code. Case, spaces and hyphens are ignored. minLength: 1.
     * @return string
     * @throws SdkError When code is omitted; use hasCode() or valueOrDefault().
     */
    public function getCode(): string { return $this->get('code'); }
    public function hasCode(): bool { return $this->has('code'); }
    /** When true, find the merchant's card even if it cannot be spent. Defaults to false.
     * @return bool
     * @throws SdkError When include_inactive is omitted; use hasIncludeInactive() or valueOrDefault().
     */
    public function getIncludeInactive(): bool { return $this->get('include_inactive'); }
    public function hasIncludeInactive(): bool { return $this->has('include_inactive'); }
}

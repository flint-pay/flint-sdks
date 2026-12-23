<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read AddressPreviousAttributes|null $address
 * @property-read string|null $name
 * Presence-aware response; omitted optional fields return null. */
final class BillingContactPreviousAttributes extends Model {
    /** @param array{'address'?: mixed, 'name'?: mixed, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('BillingContactPreviousAttributes')); }
    /** Billing address from the payment credential. Null when unavailable, such as an ACH bank debit, which records only the account holder's name. anyOf[1] (Value): {@see AddressPreviousAttributes}. anyOf[2] (Value): null.
     * @return AddressPreviousAttributes|null
     */
    public function getAddress(): AddressPreviousAttributes|null { return $this->get('address'); }
    public function hasAddress(): bool { return $this->has('address'); }
    /** Billing name from the payment credential. Null when unavailable, such as a credential that records only an address. anyOf[1] (Value): string. Billing name from the payment credential. Null when unavailable, such as a credential that records only an address. anyOf[2] (Value): null.
     * @return string|null
     */
    public function getName(): string|null { return $this->get('name'); }
    public function hasName(): bool { return $this->has('name'); }
}

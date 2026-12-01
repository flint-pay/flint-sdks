<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $card_brand
 * @property-read string $customer_id
 * @property-read string $outcome
 * Presence-aware input; omitted fields throw when accessed. */
final class SimulatePaymentMethodRequestInput extends Model {
    /** @param array{'card_brand'?: string, 'customer_id': string, 'outcome': string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('SimulatePaymentMethodRequestInput')); }
    /** Brand of the test card. Omit for Visa. Default: "visa". Value enum: "visa", "mastercard", "amex", "discover".
     * @return string
     * @throws SdkError When card_brand is omitted; use hasCardBrand() or valueOrDefault().
     */
    public function getCardBrand(): string { return $this->get('card_brand'); }
    public function hasCardBrand(): bool { return $this->has('card_brand'); }
    /** ID of an active customer with an email address in this sandbox. minLength: 1. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * @return string
     * @throws SdkError When customer_id is omitted; use hasCustomerId() or valueOrDefault().
     */
    public function getCustomerId(): string { return $this->get('customer_id'); }
    public function hasCustomerId(): bool { return $this->has('customer_id'); }
    /** Use `imported` to create a saved test card as if it had been imported. Value enum: "imported".
     * @return string
     * @throws SdkError When outcome is omitted; use hasOutcome() or valueOrDefault().
     */
    public function getOutcome(): string { return $this->get('outcome'); }
    public function hasOutcome(): bool { return $this->has('outcome'); }
}

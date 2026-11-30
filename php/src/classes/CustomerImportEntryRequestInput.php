<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read CreateCustomerRequestInput|array<array-key, mixed>|\stdClass $customer
 * @property-read string $key
 * @property-read ImportEntryRejectionInput|array<array-key, mixed>|\stdClass $rejection
 * @property-read string $source_reference
 * Presence-aware input; omitted fields throw when accessed. */
final class CustomerImportEntryRequestInput extends Model {
    /** @param mixed $values */
    public function __construct(mixed $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CustomerImportEntryRequestInput')); }
    /** The customer to create. The request body for: Create customer.
     * @return CreateCustomerRequestInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When customer is omitted; use hasCustomer() or valueOrDefault().
     */
    public function getCustomer(): mixed { return $this->get('customer'); }
    public function hasCustomer(): bool { return $this->has('customer'); }
    /** The source record key. Matching is byte for byte. Keep personal data out of this field. minLength: 1. maxLength: 255.
     * @return string
     * @throws SdkError When key is omitted; use hasKey() or valueOrDefault().
     */
    public function getKey(): string { return $this->get('key'); }
    public function hasKey(): bool { return $this->has('key'); }
    /** Why the caller rejected the row before importing it. Why the caller rejected a row before importing it.
     * @return ImportEntryRejectionInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When rejection is omitted; use hasRejection() or valueOrDefault().
     */
    public function getRejection(): mixed { return $this->get('rejection'); }
    public function hasRejection(): bool { return $this->has('rejection'); }
    /** Where the entry came from, such as a file line. minLength: 1. maxLength: 255.
     * @return string
     * @throws SdkError When source_reference is omitted; use hasSourceReference() or valueOrDefault().
     */
    public function getSourceReference(): string { return $this->get('source_reference'); }
    public function hasSourceReference(): bool { return $this->has('source_reference'); }
}

<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $customer_id
 * @property-read string $loyalty_program_id
 * @property-read MetadataRequestInput|array<array-key, mixed>|\stdClass $metadata
 * @property-read string $status
 * Presence-aware input; omitted fields throw when accessed. */
final class CreateLoyaltyAccountRequestInput extends Model {
    /** @param array{'customer_id': string, 'loyalty_program_id': string, 'metadata'?: MetadataRequestInput|array<array-key, mixed>|\stdClass, 'status'?: string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('CreateLoyaltyAccountRequestInput')); }
    /** The Flint ID of the customer. minLength: 1. pattern: ^cus_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "cus_01KEZF7C006X9JK6NZNA2SM9XD".
     * @return string
     * @throws SdkError When customer_id is omitted; use hasCustomerId() or valueOrDefault().
     */
    public function getCustomerId(): string { return $this->get('customer_id'); }
    public function hasCustomerId(): bool { return $this->has('customer_id'); }
    /** The Flint ID of the program. minLength: 1. pattern: ^lyp_[0-7][0-9A-HJKMNP-TV-Z]{25}$. Example: "lyp_01KEZF7C0083JRQXG1X4BTTXX3".
     * @return string
     * @throws SdkError When loyalty_program_id is omitted; use hasLoyaltyProgramId() or valueOrDefault().
     */
    public function getLoyaltyProgramId(): string { return $this->get('loyalty_program_id'); }
    public function hasLoyaltyProgramId(): bool { return $this->has('loyalty_program_id'); }
    /** Caller-owned metadata. Values can't be empty strings. Keys starting with flint_ are reserved for Flint, are not returned, and cannot be written through the public API. Caller-owned key-value data for a new or replaced map. Omit it for no metadata. Up to 50 key-value pairs. Keys are 1 to 256 Unicode code points, values are 1 to 4096 Unicode code points, and keys plus values total at most 32768 UTF-8 bytes. Values can't be empty strings, and keys starting with flint_ are reserved for Flint. maxProperties: 50.
     * @return MetadataRequestInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When metadata is omitted; use hasMetadata() or valueOrDefault().
     */
    public function getMetadata(): mixed { return $this->get('metadata'); }
    public function hasMetadata(): bool { return $this->has('metadata'); }
    /** The initial account status. Defaults to active. Default: "active". Value enum: "active", "inactive".
     * @return string
     * @throws SdkError When status is omitted; use hasStatus() or valueOrDefault().
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
}

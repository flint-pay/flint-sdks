<?php
declare(strict_types=1);
namespace Flint;
/**
 * @internal
 *
 * @property-read string $loyalty_account_id
 * @property-read int $expected_version
 * Presence-aware input; omitted fields throw when accessed. */
final class MeDeleteLoyaltyAccountInput extends Model {
    /** @param array{'loyalty_account_id': string, 'expected_version'?: int}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('MeDeleteLoyaltyAccountInput')); }
    /** Flint loyalty resource ID. Must be a valid ID with prefix lya_. Malformed IDs return 400 INVALID_REQUEST with detail INVALID_VALUE; well-formed IDs that do not exist return 404 RESOURCE_NOT_FOUND. Example: "lya_01KEZF7C00RBTT7GJAWBT2GDH2".
     * @return string
     * @throws SdkError When loyalty_account_id is omitted; use hasLoyaltyAccountId() or valueOrDefault().
     */
    public function getLoyaltyAccountId(): string { return $this->get('loyalty_account_id'); }
    public function hasLoyaltyAccountId(): bool { return $this->has('loyalty_account_id'); }
    /** Version last read by the caller. Format: uint64. minimum: 1. maximum: 9007199254740991.
     * @return int
     * @throws SdkError When expected_version is omitted; use hasExpectedVersion() or valueOrDefault().
     */
    public function getExpectedVersion(): int { return $this->get('expected_version'); }
    public function hasExpectedVersion(): bool { return $this->has('expected_version'); }
}

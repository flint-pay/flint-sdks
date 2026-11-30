<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read string $code
 * @property-read string $reason
 * Presence-aware input; omitted fields throw when accessed. */
final class ImportEntryRejectionDetailInput extends Model {
    /** @param array{'code': string, 'reason': string}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ImportEntryRejectionDetailInput')); }
    /** Identifies a row the caller rejected before importing it. Value enum: "ENTRY_REJECTED".
     * @return string
     * @throws SdkError When code is omitted; use hasCode() or valueOrDefault().
     */
    public function getCode(): string { return $this->get('code'); }
    public function hasCode(): bool { return $this->has('code'); }
    /** The caller's reason from rejection.reason. minLength: 1. maxLength: 64. pattern: ^[a-z][a-z0-9]*(_[a-z0-9]+)*$.
     * @return string
     * @throws SdkError When reason is omitted; use hasReason() or valueOrDefault().
     */
    public function getReason(): string { return $this->get('reason'); }
    public function hasReason(): bool { return $this->has('reason'); }
}

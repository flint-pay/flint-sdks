<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ImportEntryErrorInput|array<array-key, mixed>|\stdClass $error
 * @property-read string $reason
 * @property-read string $status
 * Presence-aware input; omitted fields throw when accessed. */
final class ImportEntryRemovalInput extends Model {
    /** @param array{'error'?: ImportEntryErrorInput|array<array-key, mixed>|\stdClass, 'reason'?: string, 'status': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], false, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ImportEntryRemovalInput')); }
    /** The rule or error that kept this record. Present for in_use and failed. The error for a failed import entry or a record kept during removal.
     * @return ImportEntryErrorInput|array<array-key, mixed>|\stdClass
     * @throws SdkError When error is omitted; use hasError() or valueOrDefault().
     */
    public function getError(): mixed { return $this->get('error'); }
    public function hasError(): bool { return $this->has('error'); }
    /** Why the record stayed. Present when the status is kept. Value enum: "has_orders", "has_payment_profile", "in_use", "failed".
     * @return string
     * @throws SdkError When reason is omitted; use hasReason() or valueOrDefault().
     */
    public function getReason(): string { return $this->get('reason'); }
    public function hasReason(): bool { return $this->has('reason'); }
    /** Whether Flint removed or kept the record. Value enum: "removed", "kept".
     * @return string
     * @throws SdkError When status is omitted; use hasStatus() or valueOrDefault().
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
}

<?php
declare(strict_types=1);
namespace Flint;
/**
 * @property-read ?ImportEntryError $error
 * @property-read ?string $reason
 * @property-read string $status
 * Presence-aware response; omitted optional fields return null. */
final class ImportEntryRemoval extends Model {
    /** @param array{'error'?: mixed, 'reason'?: string, 'status': string, ...}|object $values */
    public function __construct(array|object $values = [], array $redactFields = []) { parent::__construct($values, [], true, $redactFields, ['constraints' => true] + SchemaRegistry::source()->model('ImportEntryRemoval')); }
    /** The rule or error that kept this record. Present for in_use and failed. The error for a failed import entry or a record kept during removal.
     * @return ?ImportEntryError
     */
    public function getError(): ?ImportEntryError { return $this->get('error'); }
    public function hasError(): bool { return $this->has('error'); }
    /** Why the record stayed. Present when the status is kept. Value enum: "has_orders", "has_payment_profile", "in_use", "failed".
     * @return ?string
     */
    public function getReason(): ?string { return $this->get('reason'); }
    public function hasReason(): bool { return $this->has('reason'); }
    /** Whether Flint removed or kept the record. Value enum: "removed", "kept".
     * @return string
     */
    public function getStatus(): string { return $this->get('status'); }
    public function hasStatus(): bool { return $this->has('status'); }
}
